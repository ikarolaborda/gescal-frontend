/**
 * Domain Entity Type Definitions
 *
 * TypeScript interfaces for all domain entities in the GESCAL system
 * Mirrors Laravel models structure from gescal-api
 */

import type {
  UserRole,
  UserStatus,
  OrganizationStatus,
  PersonStatus,
  Gender,
  MaritalStatus,
  EducationLevel,
  WorkStatus,
  HousingType,
  HousingMaterial,
  BenefitType,
  BenefitStatus,
  RelationshipType,
  VisitType,
  VisitStatus,
  AddressType,
  DocumentType,
  PriorityLevel,
} from './enums'

/**
 * Base timestamps for all entities
 */
export interface Timestamps {
  created_at: string
  updated_at: string
}

/**
 * Soft delete timestamp
 */
export interface SoftDeletes extends Timestamps {
  deleted_at: string | null
}

/**
 * Organization Entity
 * Backend: app/Models/Organization.php
 */
export interface Organization extends SoftDeletes {
  id: number
  name: string
  cnpj: string | null
  status: OrganizationStatus
  address: string | null
  city: string | null
  state: string | null
  zip_code: string | null
  phone: string | null
  email: string | null
  created_by: number | null
  updated_by: number | null

  // Relationships
  users?: User[]
  people?: Person[]
  owner?: User
}

/**
 * User Entity
 * Backend: app/Models/User.php
 */
export interface User extends SoftDeletes {
  id: number
  organization_id: number
  name: string
  email: string
  email_verified_at: string | null
  cpf: string | null
  phone: string | null
  role: UserRole
  status: UserStatus
  last_login_at: string | null
  created_by: number | null
  updated_by: number | null

  // Relationships
  organization?: Organization
  roles?: UserRoleAssignment[]
  created_people?: Person[]
  updated_people?: Person[]
}

/**
 * User Role Assignment (Pivot)
 * Backend: app/Models/UserRole.php
 */
export interface UserRoleAssignment extends Timestamps {
  id: number
  user_id: number
  role: UserRole
  assigned_by: number | null
  assigned_at: string

  // Relationships
  user?: User
  assigner?: User
}

/**
 * Person (Family Member) Entity
 * Backend: app/Models/Person.php
 */
export interface Person extends SoftDeletes {
  id: number
  organization_id: number
  family_id: number | null
  name: string
  cpf: string | null
  rg: string | null
  birth_date: string | null
  gender: Gender | null
  marital_status: MaritalStatus | null
  education_level: EducationLevel | null
  work_status: WorkStatus | null
  monthly_income: number | null
  is_family_head: boolean
  phone: string | null
  email: string | null
  notes: string | null
  status: PersonStatus
  created_by: number
  updated_by: number | null

  // Relationships
  organization?: Organization
  family?: Family
  addresses?: Address[]
  benefits?: Benefit[]
  visits?: Visit[]
  documents?: Document[]
  relationships?: FamilyRelationship[]
  creator?: User
  updater?: User
}

/**
 * Family Entity
 * Backend: app/Models/Family.php
 */
export interface Family extends SoftDeletes {
  id: number
  organization_id: number
  reference_number: string
  housing_type: HousingType | null
  housing_material: HousingMaterial | null
  total_monthly_income: number | null
  per_capita_income: number | null
  number_of_members: number
  vulnerabilities: string | null
  notes: string | null
  created_by: number
  updated_by: number | null

  // Relationships
  organization?: Organization
  members?: Person[]
  head?: Person
  addresses?: Address[]
  creator?: User
  updater?: User
}

/**
 * Family Relationship Entity
 * Backend: app/Models/FamilyRelationship.php
 */
export interface FamilyRelationship extends Timestamps {
  id: number
  person_id: number
  related_person_id: number
  relationship_type: RelationshipType
  notes: string | null

  // Relationships
  person?: Person
  related_person?: Person
}

/**
 * Address Entity
 * Backend: app/Models/Address.php
 */
export interface Address extends Timestamps {
  id: number
  addressable_type: string // polymorphic: Person | Family
  addressable_id: number
  type: AddressType
  street: string
  number: string | null
  complement: string | null
  neighborhood: string
  city: string
  state: string
  zip_code: string
  reference: string | null
  is_primary: boolean

  // Polymorphic relationship
  addressable?: Person | Family
}

/**
 * Benefit Entity
 * Backend: app/Models/Benefit.php
 */
export interface Benefit extends SoftDeletes {
  id: number
  organization_id: number
  person_id: number
  type: BenefitType
  status: BenefitStatus
  nis_number: string | null
  monthly_amount: number | null
  start_date: string | null
  end_date: string | null
  renewal_date: string | null
  notes: string | null
  created_by: number
  updated_by: number | null

  // Relationships
  organization?: Organization
  person?: Person
  creator?: User
  updater?: User
}

/**
 * Visit/Attendance Entity
 * Backend: app/Models/Visit.php
 */
export interface Visit extends SoftDeletes {
  id: number
  organization_id: number
  person_id: number
  attended_by: number
  type: VisitType
  status: VisitStatus
  scheduled_at: string | null
  completed_at: string | null
  priority: PriorityLevel
  reason: string | null
  observations: string | null
  outcomes: string | null
  follow_up_required: boolean
  follow_up_date: string | null
  created_by: number
  updated_by: number | null

  // Relationships
  organization?: Organization
  person?: Person
  attendant?: User
  creator?: User
  updater?: User
}

/**
 * Document/Attachment Entity
 * Backend: app/Models/Document.php
 */
export interface Document extends Timestamps {
  id: number
  organization_id: number
  documentable_type: string // polymorphic: Person | Benefit | Visit
  documentable_id: number
  type: DocumentType
  title: string
  description: string | null
  file_path: string
  file_name: string
  file_size: number
  mime_type: string
  uploaded_by: number

  // Relationships
  organization?: Organization
  documentable?: Person | Benefit | Visit
  uploader?: User
}

/**
 * Audit Log Entry
 * Backend: App audit log system
 */
export interface AuditLog extends Timestamps {
  id: number
  user_id: number | null
  organization_id: number | null
  auditable_type: string
  auditable_id: number
  event: string
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  ip_address: string | null
  user_agent: string | null

  // Relationships
  user?: User
  organization?: Organization
}

/**
 * Pagination meta information
 */
export interface PaginationMeta {
  current_page: number
  from: number | null
  last_page: number
  per_page: number
  to: number | null
  total: number
}

/**
 * Pagination links
 */
export interface PaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

/**
 * Generic paginated response
 */
export interface PaginatedData<T> {
  data: T[]
  links: PaginationLinks
  meta: PaginationMeta
}
