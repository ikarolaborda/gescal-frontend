/**
 * Application-wide TypeScript Enumerations
 *
 * Mirrors backend enums defined in Laravel API
 * Source: gescal-api/app/Enums/
 */

/**
 * User roles in the system
 * Backend: app/Enums/UserRole.php
 */
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  COORDINATOR = 'coordinator',
  SOCIAL_WORKER = 'social_worker',
  VIEWER = 'viewer',
}

/**
 * User account status
 * Backend: app/Enums/UserStatus.php
 */
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING_APPROVAL = 'pending_approval',
}

/**
 * Organization status
 * Backend: app/Enums/OrganizationStatus.php
 */
export enum OrganizationStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

/**
 * Person registration status in CRAS
 * Backend: app/Enums/PersonStatus.php
 */
export enum PersonStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DECEASED = 'deceased',
  TRANSFERRED = 'transferred',
}

/**
 * Gender/sex identification
 * Backend: app/Enums/Gender.php
 */
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  NON_BINARY = 'non_binary',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

/**
 * Marital status
 * Backend: app/Enums/MaritalStatus.php
 */
export enum MaritalStatus {
  SINGLE = 'single',
  MARRIED = 'married',
  DIVORCED = 'divorced',
  WIDOWED = 'widowed',
  SEPARATED = 'separated',
  COMMON_LAW = 'common_law',
}

/**
 * Educational attainment level
 * Backend: app/Enums/EducationLevel.php
 */
export enum EducationLevel {
  ILLITERATE = 'illiterate',
  ELEMENTARY_INCOMPLETE = 'elementary_incomplete',
  ELEMENTARY_COMPLETE = 'elementary_complete',
  HIGH_SCHOOL_INCOMPLETE = 'high_school_incomplete',
  HIGH_SCHOOL_COMPLETE = 'high_school_complete',
  HIGHER_EDUCATION_INCOMPLETE = 'higher_education_incomplete',
  HIGHER_EDUCATION_COMPLETE = 'higher_education_complete',
  POSTGRADUATE = 'postgraduate',
}

/**
 * Employment/work situation status
 * Backend: app/Enums/WorkStatus.php
 */
export enum WorkStatus {
  EMPLOYED_FORMAL = 'employed_formal',
  EMPLOYED_INFORMAL = 'employed_informal',
  SELF_EMPLOYED = 'self_employed',
  UNEMPLOYED = 'unemployed',
  RETIRED = 'retired',
  STUDENT = 'student',
  HOUSEWIFE = 'housewife',
  UNABLE_TO_WORK = 'unable_to_work',
}

/**
 * Type of housing/dwelling
 * Backend: app/Enums/HousingType.php
 */
export enum HousingType {
  OWNED = 'owned',
  RENTED = 'rented',
  FINANCED = 'financed',
  BORROWED = 'borrowed',
  OCCUPATION = 'occupation',
  HOMELESS = 'homeless',
  OTHER = 'other',
}

/**
 * Construction material of dwelling
 * Backend: app/Enums/HousingMaterial.php
 */
export enum HousingMaterial {
  MASONRY = 'masonry',
  WOOD = 'wood',
  MIXED = 'mixed',
  IMPROVISED = 'improvised',
  OTHER = 'other',
}

/**
 * Type of social benefit
 * Backend: app/Enums/BenefitType.php
 */
export enum BenefitType {
  BOLSA_FAMILIA = 'bolsa_familia',
  BPC = 'bpc',
  AUXILIO_BRASIL = 'auxilio_brasil',
  EMERGENCY_AID = 'emergency_aid',
  FOOD_BASKET = 'food_basket',
  FINANCIAL_AID = 'financial_aid',
  MATERIAL_AID = 'material_aid',
  OTHER = 'other',
}

/**
 * Status of benefit application/registration
 * Backend: app/Enums/BenefitStatus.php
 */
export enum BenefitStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  CANCELLED = 'cancelled',
  PENDING = 'pending',
  DENIED = 'denied',
}

/**
 * Type of family relationship
 * Backend: app/Enums/RelationshipType.php
 */
export enum RelationshipType {
  SPOUSE = 'spouse',
  PARTNER = 'partner',
  CHILD = 'child',
  PARENT = 'parent',
  SIBLING = 'sibling',
  GRANDPARENT = 'grandparent',
  GRANDCHILD = 'grandchild',
  OTHER_RELATIVE = 'other_relative',
  NO_RELATION = 'no_relation',
}

/**
 * Type of social service visit/attendance
 * Backend: app/Enums/VisitType.php
 */
export enum VisitType {
  INITIAL_INTERVIEW = 'initial_interview',
  FOLLOW_UP = 'follow_up',
  HOME_VISIT = 'home_visit',
  GROUP_ATTENDANCE = 'group_attendance',
  REFERRAL = 'referral',
  EMERGENCY = 'emergency',
  OTHER = 'other',
}

/**
 * Status of service visit/attendance
 * Backend: app/Enums/VisitStatus.php
 */
export enum VisitStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
  RESCHEDULED = 'rescheduled',
}

/**
 * Type of address/location
 * Backend: app/Enums/AddressType.php
 */
export enum AddressType {
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
  REFERENCE = 'reference',
  OTHER = 'other',
}

/**
 * Type of document/file attachment
 * Backend: app/Enums/DocumentType.php
 */
export enum DocumentType {
  CPF = 'cpf',
  RG = 'rg',
  BIRTH_CERTIFICATE = 'birth_certificate',
  PROOF_OF_RESIDENCE = 'proof_of_residence',
  INCOME_PROOF = 'income_proof',
  PHOTO = 'photo',
  MEDICAL_REPORT = 'medical_report',
  OTHER = 'other',
}

/**
 * Priority level for service/case
 * Backend: app/Enums/PriorityLevel.php
 */
export enum PriorityLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

/**
 * HTTP methods for API requests
 */
export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}

/**
 * Notification types for user feedback
 */
export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

/**
 * Form validation state
 */
export enum ValidationState {
  IDLE = 'idle',
  VALIDATING = 'validating',
  VALID = 'valid',
  INVALID = 'invalid',
}

/**
 * Loading state for async operations
 */
export enum LoadingState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

/**
 * Sort direction for data tables
 */
export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Filter operator for data queries
 */
export enum FilterOperator {
  EQUALS = 'eq',
  NOT_EQUALS = 'ne',
  GREATER_THAN = 'gt',
  GREATER_THAN_OR_EQUAL = 'gte',
  LESS_THAN = 'lt',
  LESS_THAN_OR_EQUAL = 'lte',
  LIKE = 'like',
  IN = 'in',
  NOT_IN = 'not_in',
  BETWEEN = 'between',
}
