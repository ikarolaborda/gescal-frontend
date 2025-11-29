# Data Model: Complete Application with Tailwind v4 Migration

**Feature**: 001-full-app-tailwind-v4
**Date**: 2025-11-24
**Status**: Design Phase

This document defines the frontend data model for the GESCAL application, including entities, relationships, validation rules, and state transitions.

---

## Entity Overview

```mermaid
erDiagram
    USER ||--o{ PERSON : manages
    USER {
        string id PK
        string email UK
        string name
        enum role
        datetime created_at
    }

    PERSON ||--o{ FAMILY_MEMBER : belongs_to
    PERSON {
        string id PK
        string cpf UK
        string rg
        string name
        date birth_date
        enum gender
        string email
        string phone
        json address
        enum status
        datetime created_at
    }

    FAMILY ||--o{ FAMILY_MEMBER : contains
    FAMILY {
        string id PK
        json address
        decimal total_income
        enum status
        datetime created_at
    }

    FAMILY_MEMBER {
        string id PK
        string person_id FK
        string family_id FK
        enum relationship_type
        decimal income
        datetime joined_at
    }

    BENEFIT ||--o{ ENROLLMENT : has
    BENEFIT {
        string id PK
        string name
        string description
        json eligibility_criteria
        decimal amount
        enum status
    }

    ENROLLMENT ||--|| PERSON : enrolls
    ENROLLMENT ||--|| FAMILY : enrolls
    ENROLLMENT {
        string id PK
        string benefit_id FK
        string enrollee_id FK
        enum enrollee_type
        enum status
        date start_date
        date end_date
        string approval_reason
        string denial_reason
    }

    VISIT ||--|| PERSON : visits
    VISIT ||--|| USER : assigned_to
    VISIT {
        string id PK
        string person_id FK
        string social_worker_id FK
        datetime scheduled_at
        datetime completed_at
        enum visit_type
        enum status
        text notes
    }
```

---

## Entities

### 1. User

Represents system users (administrators and social workers).

**Attributes**:
```typescript
interface User {
  id: string                 // UUID
  email: string              // Unique, validated
  name: string
  role: UserRole             // 'admin' | 'social_worker' | 'viewer'
  avatar_url?: string        // Optional profile picture
  created_at: string         // ISO 8601 datetime
  updated_at: string
}

enum UserRole {
  ADMIN = 'admin',
  SOCIAL_WORKER = 'social_worker',
  VIEWER = 'viewer'
}
```

**Validation Rules**:
- `email`: Must be valid email format, unique
- `name`: Minimum 3 characters
- `role`: Must be one of enum values
- All fields required except `avatar_url`

**State Transitions**: N/A (no status field)

---

### 2. Person

Core entity representing individuals in the social assistance system.

**Attributes**:
```typescript
interface Person {
  id: string                 // UUID
  cpf: string                // Brazilian tax ID (unique)
  rg?: string                // National ID (optional)
  name: string
  birth_date: string         // ISO 8601 date (YYYY-MM-DD)
  gender: Gender             // 'male' | 'female' | 'other' | 'not_informed'
  email?: string             // Optional
  phone?: string             // Optional
  address?: Address          // Optional nested object
  status: PersonStatus       // 'active' | 'inactive'
  created_at: string
  updated_at: string
}

enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  NOT_INFORMED = 'not_informed'
}

enum PersonStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

interface Address {
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string            // BR state code (e.g., 'SP', 'RJ')
  zip_code: string         // CEP format: 12345-678
  country: string          // Default: 'BR'
}
```

**Validation Rules**:
- `cpf`: Must match format `\d{3}\.\d{3}\.\d{3}-\d{2}`, must be unique, must pass CPF validation algorithm
- `rg`: Optional, alphanumeric
- `name`: Minimum 3 characters
- `birth_date`: Must be valid date, cannot be in the future, person must be at least 1 year old
- `email`: Must be valid email format if provided
- `phone`: Must match BR phone format `\(?\d{2}\)?\s?\d{4,5}-?\d{4}` if provided
- `address.zip_code`: Must match format `\d{5}-?\d{3}` if provided
- `address.state`: Must be valid BR state code if provided
- `status`: Defaults to 'active'

**State Transitions**:
```
active → inactive (Mark as Inactive action)
inactive → active (Reactivate action - admin only)
```

**Business Rules**:
- Cannot delete person with active benefit enrollments
- Cannot mark inactive if person has pending visit scheduled
- CPF cannot be changed after creation (immutable)

---

### 3. Family

Represents household units grouping related people.

**Attributes**:
```typescript
interface Family {
  id: string                 // UUID
  address?: Address          // Optional household address
  total_income: number       // Calculated from members' incomes
  status: FamilyStatus       // 'active' | 'inactive'
  created_at: string
  updated_at: string
  head_of_household_id: string  // References Person ID
}

enum FamilyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}
```

**Validation Rules**:
- `total_income`: Must be >= 0, calculated automatically from family members
- `status`: Defaults to 'active'
- `head_of_household_id`: Must reference an existing active person

**State Transitions**:
```
active → inactive (Mark as Inactive action)
inactive → active (Reactivate action - admin only)
```

**Business Rules**:
- Must have exactly one head of household
- Cannot delete family with active benefit enrollments
- `total_income` is sum of all members' incomes (auto-calculated)

---

### 4. FamilyMember

Junction entity linking Person to Family with relationship metadata.

**Attributes**:
```typescript
interface FamilyMember {
  id: string                      // UUID
  person_id: string               // FK to Person
  family_id: string               // FK to Family
  relationship_type: RelationshipType
  income: number                  // Individual income
  joined_at: string               // ISO 8601 datetime
}

enum RelationshipType {
  HEAD = 'head',
  SPOUSE = 'spouse',
  CHILD = 'child',
  PARENT = 'parent',
  SIBLING = 'sibling',
  OTHER = 'other'
}
```

**Validation Rules**:
- `person_id`: Must reference existing active person
- `family_id`: Must reference existing family
- `relationship_type`: Must be one of enum values
- `income`: Must be >= 0
- One person can belong to only one family at a time

**Business Rules**:
- Exactly one member per family must have `relationship_type = 'head'`
- Cannot add person to family if they already belong to another family
- Removing head of household requires assigning new head first

---

### 5. Benefit

Represents social benefit programs available for enrollment.

**Attributes**:
```typescript
interface Benefit {
  id: string                 // UUID
  name: string
  description: string
  eligibility_criteria: EligibilityCriteria
  amount: number             // Monthly benefit amount (BRL)
  status: BenefitStatus      // 'active' | 'inactive'
  created_at: string
  updated_at: string
}

interface EligibilityCriteria {
  max_family_income?: number    // Max per capita income
  min_age?: number              // Minimum age
  max_age?: number              // Maximum age
  required_documents?: string[] // List of required docs
}

enum BenefitStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}
```

**Validation Rules**:
- `name`: Minimum 3 characters, unique
- `description`: Minimum 10 characters
- `amount`: Must be >= 0
- `status`: Defaults to 'active'

**State Transitions**:
```
active → inactive (Deactivate program)
inactive → active (Reactivate program - admin only)
```

---

### 6. Enrollment

Records person or family participation in benefit programs.

**Attributes**:
```typescript
interface Enrollment {
  id: string                 // UUID
  benefit_id: string         // FK to Benefit
  enrollee_id: string        // FK to Person or Family
  enrollee_type: EnrolleeType // 'person' | 'family'
  status: EnrollmentStatus   // State machine
  start_date?: string        // ISO 8601 date (when approved)
  end_date?: string          // ISO 8601 date (when cancelled/completed)
  approval_reason?: string   // Admin notes for approval
  denial_reason?: string     // Admin notes for denial
  created_at: string         // Enrollment request date
  updated_at: string
}

enum EnrolleeType {
  PERSON = 'person',
  FAMILY = 'family'
}

enum EnrollmentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  DENIED = 'denied'
}
```

**Validation Rules**:
- `benefit_id`: Must reference existing active benefit
- `enrollee_id`: Must reference existing active person or family (based on `enrollee_type`)
- `enrollee_type`: Must be 'person' or 'family'
- `status`: Defaults to 'pending'
- `start_date`: Required when status = 'approved' or 'active'
- `end_date`: Required when status = 'cancelled' or 'completed'
- `approval_reason`: Required when status = 'approved'
- `denial_reason`: Required when status = 'denied'

**State Transitions**:
```
pending → approved (Admin approval) [requires approval_reason]
pending → denied (Admin denial) [requires denial_reason]
approved → active (Automatic or manual activation)
active → cancelled (User or admin cancellation) [requires end_date]
active → completed (Natural end of benefit period) [requires end_date]
```

**Business Rules**:
- Cannot enroll same person/family in same benefit twice if already active
- Cannot approve enrollment if benefit is inactive
- Cannot cancel enrollment if status is 'completed' or 'denied'

---

### 7. Visit

Represents scheduled or completed home visits for assessment.

**Attributes**:
```typescript
interface Visit {
  id: string                 // UUID
  person_id: string          // FK to Person (primary subject)
  family_id?: string         // FK to Family (optional - visit may be family-level)
  social_worker_id: string   // FK to User (assigned social worker)
  scheduled_at: string       // ISO 8601 datetime
  completed_at?: string      // ISO 8601 datetime (when marked complete)
  visit_type: VisitType      // 'initial' | 'follow_up' | 'emergency'
  status: VisitStatus        // 'scheduled' | 'completed' | 'cancelled'
  notes?: string             // Visit observations (after completion)
  attachments?: Attachment[] // Photos/documents
  created_at: string
  updated_at: string
}

enum VisitType {
  INITIAL = 'initial',
  FOLLOW_UP = 'follow_up',
  EMERGENCY = 'emergency'
}

enum VisitStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

interface Attachment {
  id: string
  file_name: string
  file_url: string
  file_type: string         // MIME type
  file_size: number         // Bytes
  uploaded_at: string
}
```

**Validation Rules**:
- `person_id`: Must reference existing active person
- `social_worker_id`: Must reference existing user with role 'social_worker' or 'admin'
- `scheduled_at`: Must be in the future (for new visits)
- `visit_type`: Must be one of enum values
- `status`: Defaults to 'scheduled'
- `notes`: Required when status = 'completed'
- `completed_at`: Required when status = 'completed'
- `attachments[].file_size`: Max 10MB per file

**State Transitions**:
```
scheduled → completed (Mark visit complete) [requires notes, completed_at]
scheduled → cancelled (Cancel visit)
```

**Business Rules**:
- Cannot edit visit after completion
- Cannot schedule visit for inactive person
- Social worker cannot be assigned to more than 5 visits per day
- Completed visits cannot be deleted (soft delete/archive only)

---

## Validation Schemas (Zod)

### Person Schema

```typescript
import { z } from 'zod'

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/
const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/
const cepRegex = /^\d{5}-?\d{3}$/

export const addressSchema = z.object({
  street: z.string().min(3),
  number: z.string(),
  complement: z.string().optional(),
  neighborhood: z.string().min(3),
  city: z.string().min(3),
  state: z.string().length(2).toUpperCase(),
  zip_code: z.string().regex(cepRegex, 'CEP inválido'),
  country: z.string().default('BR')
})

export const personSchema = z.object({
  cpf: z.string().regex(cpfRegex, 'CPF inválido'),
  rg: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  birth_date: z.string().refine((date) => {
    const birthDate = new Date(date)
    const today = new Date()
    const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1))
    return birthDate <= oneYearAgo
  }, 'Pessoa deve ter no mínimo 1 ano'),
  gender: z.enum(['male', 'female', 'other', 'not_informed']),
  email: z.string().email('E-mail inválido').optional(),
  phone: z.string().regex(phoneRegex, 'Telefone inválido').optional(),
  address: addressSchema.optional(),
  status: z.enum(['active', 'inactive']).default('active')
})
```

### Family Schema

```typescript
export const familySchema = z.object({
  address: addressSchema.optional(),
  total_income: z.number().min(0).default(0),
  status: z.enum(['active', 'inactive']).default('active'),
  head_of_household_id: z.string().uuid()
})
```

### Enrollment Schema

```typescript
export const enrollmentSchema = z.object({
  benefit_id: z.string().uuid(),
  enrollee_id: z.string().uuid(),
  enrollee_type: z.enum(['person', 'family']),
  status: z.enum(['pending', 'approved', 'active', 'cancelled', 'completed', 'denied']).default('pending'),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  approval_reason: z.string().optional(),
  denial_reason: z.string().optional()
}).refine((data) => {
  if (['approved', 'active'].includes(data.status) && !data.start_date) {
    return false
  }
  if (data.status === 'approved' && !data.approval_reason) {
    return false
  }
  if (data.status === 'denied' && !data.denial_reason) {
    return false
  }
  return true
}, 'Campos obrigatórios faltando para o status')
```

---

## Summary

- **8 Core Entities**: User, Person, Family, FamilyMember, Benefit, Enrollment, Visit, Attachment
- **State Machines**: Enrollment (6 states), Visit (3 states), Person (2 states)
- **Validation**: Zod schemas for type-safe runtime validation
- **Relationships**: One-to-many, many-to-many (via junction tables)
- **Business Rules**: Documented constraints and invariants

All entities follow JSON:API 1.0 structure with `type`, `id`, `attributes`, and `relationships`.
