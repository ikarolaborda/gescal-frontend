# Tasks: Complete Application with Tailwind v4 Migration

**Input**: Design documents from `/specs/001-full-app-tailwind-v4/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Feature Branch**: `001-full-app-tailwind-v4`
**Created**: 2025-11-24

**Tests**: Tests are OPTIONAL - only included if explicitly requested. This feature does NOT require tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `app/` directory at repository root (Nuxt 4 structure)
- Paths shown below use `app/` structure per plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and dependency installation

- [X] T001 Install @nuxtjs/i18n module via pnpm (`pnpm add @nuxtjs/i18n`)
- [X] T002 [P] Create i18n.config.ts file in project root with Composition API configuration
- [X] T003 [P] Create app/locales/pt-BR.json for Portuguese translations
- [X] T004 [P] Create app/locales/en.json for English translations
- [X] T005 Update nuxt.config.ts to add @nuxtjs/i18n module with locale configuration
- [X] T006 [P] Create .env.example file documenting required environment variables
- [X] T007 [P] Verify existing app/types/enums.ts contains all required enumerations from data-model.md
- [X] T008 [P] Verify existing app/types/entities.d.ts contains all entity interfaces from data-model.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T009 Create app/schemas/person.ts with Zod validation schema for Person entity
- [X] T010 [P] Create app/schemas/family.ts with Zod validation schema for Family entity
- [X] T011 [P] Create app/schemas/enrollment.ts with Zod validation schema for Enrollment entity
- [X] T012 [P] Create app/schemas/visit.ts with Zod validation schema for Visit entity
- [X] T013 [P] Create app/schemas/address.ts with Zod schema for Address nested object
- [X] T014 Create app/components/ui/Table.vue component with sorting and filtering support
- [X] T015 [P] Create app/components/ui/Pagination.vue component with page controls
- [X] T016 [P] Create app/components/ui/Tabs.vue component for tab navigation
- [X] T017 [P] Create app/components/ui/DatePicker.vue component for date inputs
- [X] T018 Update app/components/layout/AppHeader.vue to add language selector dropdown
- [X] T019 Update app/components/layout/AppSidebar.vue to add module navigation links (People, Families, Benefits, Visits)
- [X] T020 Populate app/locales/pt-BR.json with common translation keys (common.actions, common.labels, errors)
- [X] T021 Populate app/locales/en.json with common translation keys (common.actions, common.labels, errors)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - User Authentication & Access (Priority: P1) 🎯 MVP

**Goal**: Enable secure login, registration, and session management

**Independent Test**: Users can navigate to login page, enter credentials, successfully authenticate, be redirected to dashboard, close browser, reopen, and still be logged in without re-entering credentials.

### Implementation for User Story 1

- [X] T022 [P] [US1] Create app/pages/auth/login.vue page with email/password form
- [X] T023 [P] [US1] Create app/pages/auth/register.vue page with name/email/password/confirmation form
- [X] T024 [P] [US1] Create app/pages/auth/forgot-password.vue page with email input form
- [X] T025 [US1] Add login translations to app/locales/pt-BR.json (auth.login.title, auth.login.submit, etc.)
- [X] T026 [US1] Add login translations to app/locales/en.json
- [X] T027 [US1] Add register translations to app/locales/pt-BR.json (auth.register.title, etc.)
- [X] T028 [US1] Add register translations to app/locales/en.json
- [X] T029 [US1] Add forgot-password translations to app/locales/pt-BR.json
- [X] T030 [US1] Add forgot-password translations to app/locales/en.json
- [X] T031 [US1] Update app/pages/index.vue to redirect to dashboard if authenticated, otherwise to login
- [ ] T032 [US1] Test authentication flow: login → dashboard redirect → logout → login redirect
- [ ] T033 [US1] Test session persistence: login → close browser → reopen → verify still authenticated
- [ ] T034 [US1] Test registration flow: register → auto-login → dashboard redirect
- [ ] T035 [US1] Test password recovery flow: forgot-password → receive email (mock check)

**Checkpoint**: At this point, User Story 1 (authentication) should be fully functional and testable independently

---

## Phase 4: User Story 2 - Dashboard Overview & Navigation (Priority: P2)

**Goal**: Provide centralized dashboard with key metrics and navigation hub

**Independent Test**: Authenticated users land on dashboard, see summary statistics (total people, families, benefits, visits), view recent activities, and navigate to any module via sidebar or quick action cards.

### Implementation for User Story 2

- [X] T036 [P] [US2] Create app/pages/dashboard/index.vue with statistics cards layout
- [X] T037 [P] [US2] Create app/components/dashboard/StatCard.vue component for count display
- [X] T038 [P] [US2] Create app/components/dashboard/RecentActivities.vue component for activity feed
- [X] T039 [P] [US2] Create app/components/dashboard/QuickActions.vue component with action cards
- [X] T040 [US2] Create app/composables/useDashboard.ts composable for fetching dashboard statistics
- [X] T041 [US2] Add dashboard translations to app/locales/pt-BR.json (dashboard.title, dashboard.stats.people, etc.)
- [X] T042 [US2] Add dashboard translations to app/locales/en.json
- [X] T043 [US2] Update app/middleware/auth.ts to set default redirect to /dashboard after login
- [X] T044 [US2] Implement dashboard statistics API call in app/composables/useDashboard.ts
- [X] T045 [US2] Implement recent activities API call in app/composables/useDashboard.ts
- [X] T046 [US2] Wire up QuickActions.vue to navigate to respective CRUD pages (create person, create family, etc.)
- [ ] T047 [US2] Test dashboard loads with correct statistics after authentication
- [ ] T048 [US2] Test quick actions navigate to correct pages
- [ ] T049 [US2] Test sidebar navigation links route to modules

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently (auth + dashboard)

---

## Phase 5: User Story 3 - People Management (Priority: P3)

**Goal**: Enable registration, search, viewing, updating, and management of people

**Independent Test**: Users can list all registered people with filters (name, CPF, status), create new person records with complete information, view person details, edit existing records, and mark people as inactive.

### Implementation for User Story 3

- [ ] T050 [P] [US3] Create app/pages/people/index.vue list view with table and filters
- [ ] T051 [P] [US3] Create app/pages/people/create.vue creation form page
- [ ] T052 [P] [US3] Create app/pages/people/[id].vue detail/edit view page
- [ ] T053 [P] [US3] Create app/components/people/PersonForm.vue form component with all fields
- [ ] T054 [P] [US3] Create app/components/people/PersonCard.vue card component for detail display
- [ ] T055 [P] [US3] Create app/components/people/PersonFilters.vue filters component with search/CPF/status
- [ ] T056 [P] [US3] Create app/composables/usePeople.ts composable for People CRUD operations
- [ ] T057 [P] [US3] Create app/stores/people.ts Pinia store for people list state
- [ ] T058 [US3] Add people translations to app/locales/pt-BR.json (people.list.title, people.form.fields.*, etc.)
- [ ] T059 [US3] Add people translations to app/locales/en.json
- [ ] T060 [US3] Implement list people API call with pagination in app/composables/usePeople.ts
- [ ] T061 [US3] Implement create person API call in app/composables/usePeople.ts
- [ ] T062 [US3] Implement get person by ID API call in app/composables/usePeople.ts
- [ ] T063 [US3] Implement update person API call in app/composables/usePeople.ts
- [ ] T064 [US3] Implement mark person inactive API call in app/composables/usePeople.ts
- [ ] T065 [US3] Wire up PersonForm.vue to useForm composable with person schema validation
- [ ] T066 [US3] Wire up PersonFilters.vue to useFilter composable with debouncing
- [ ] T067 [US3] Integrate usePagination composable into people list page
- [ ] T068 [US3] Add CPF format validation and display formatting in PersonForm.vue
- [ ] T069 [US3] Add phone format validation and display formatting in PersonForm.vue
- [ ] T070 [US3] Add CEP (zip code) format validation in address fields
- [ ] T071 [US3] Test people list loads with pagination
- [ ] T072 [US3] Test search filter by name returns correct results
- [ ] T073 [US3] Test search filter by CPF returns correct results
- [ ] T074 [US3] Test create person with valid data saves successfully
- [ ] T075 [US3] Test create person with invalid CPF shows validation error
- [ ] T076 [US3] Test person detail page loads correctly
- [ ] T077 [US3] Test edit person updates fields successfully
- [ ] T078 [US3] Test mark person inactive changes status

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently (auth + dashboard + people CRUD)

---

## Phase 6: User Story 4 - Family Management (Priority: P4)

**Goal**: Enable creation of family groups, member assignment, relationship management, and household tracking

**Independent Test**: Users can create new family records, add/remove family members with defined relationships (head, spouse, child, etc.), view family composition, and manage family address and income data.

### Implementation for User Story 4

- [ ] T079 [P] [US4] Create app/pages/families/index.vue list view with families table
- [ ] T080 [P] [US4] Create app/pages/families/create.vue family creation form page
- [ ] T081 [P] [US4] Create app/pages/families/[id].vue family detail/edit view page
- [ ] T082 [P] [US4] Create app/components/families/FamilyForm.vue form component for family data
- [ ] T083 [P] [US4] Create app/components/families/FamilyMemberList.vue component for displaying members
- [ ] T084 [P] [US4] Create app/components/families/FamilyComposition.vue component with member relationship visualization
- [ ] T085 [P] [US4] Create app/components/families/AddMemberModal.vue modal for adding family members
- [ ] T086 [P] [US4] Create app/composables/useFamilies.ts composable for Family CRUD operations
- [ ] T087 [P] [US4] Create app/stores/families.ts Pinia store for families list state
- [ ] T088 [US4] Add families translations to app/locales/pt-BR.json (families.list.title, families.form.*, etc.)
- [ ] T089 [US4] Add families translations to app/locales/en.json
- [ ] T090 [US4] Implement list families API call with pagination in app/composables/useFamilies.ts
- [ ] T091 [US4] Implement create family API call in app/composables/useFamilies.ts
- [ ] T092 [US4] Implement get family by ID API call with included members in app/composables/useFamilies.ts
- [ ] T093 [US4] Implement update family API call in app/composables/useFamilies.ts
- [ ] T094 [US4] Implement add family member API call in app/composables/useFamilies.ts
- [ ] T095 [US4] Implement remove family member API call in app/composables/useFamilies.ts
- [ ] T096 [US4] Wire up FamilyForm.vue to select head of household from existing people
- [ ] T097 [US4] Wire up AddMemberModal.vue to search and select people for family membership
- [ ] T098 [US4] Implement relationship type dropdown (head, spouse, child, parent, sibling, other) in AddMemberModal.vue
- [ ] T099 [US4] Implement total family income calculation (sum of all member incomes) in FamilyComposition.vue
- [ ] T100 [US4] Add validation to ensure exactly one head of household per family in FamilyForm.vue
- [ ] T101 [US4] Test family list loads correctly
- [ ] T102 [US4] Test create family with head of household saves successfully
- [ ] T103 [US4] Test add family member with relationship type works
- [ ] T104 [US4] Test remove family member dissociates person from family
- [ ] T105 [US4] Test total family income calculates correctly
- [ ] T106 [US4] Test cannot add same person to multiple families simultaneously

**Checkpoint**: At this point, User Stories 1-4 should all work independently (auth + dashboard + people + families)

---

## Phase 7: User Story 5 - Benefits Enrollment & Tracking (Priority: P5)

**Goal**: Enable enrollment of people/families in benefit programs, status tracking, and lifecycle management

**Independent Test**: Users can view available benefit programs, enroll a person or family, track enrollment status (pending, approved, active, cancelled), and record benefit distribution events.

### Implementation for User Story 5

- [ ] T107 [P] [US5] Create app/pages/benefits/index.vue programs list view page
- [ ] T108 [P] [US5] Create app/pages/benefits/[id].vue program detail view page
- [ ] T109 [P] [US5] Create app/pages/benefits/enrollments/index.vue enrollments list view page
- [ ] T110 [P] [US5] Create app/pages/benefits/enrollments/[id].vue enrollment detail view page
- [ ] T111 [P] [US5] Create app/components/benefits/BenefitCard.vue component for program display
- [ ] T112 [P] [US5] Create app/components/benefits/EnrollmentForm.vue component for enrollment creation
- [ ] T113 [P] [US5] Create app/components/benefits/EnrollmentStatusBadge.vue component for status visualization
- [ ] T114 [P] [US5] Create app/components/benefits/DistributionLogForm.vue component for recording distributions
- [ ] T115 [P] [US5] Create app/composables/useBenefits.ts composable for Benefits CRUD operations
- [ ] T116 [P] [US5] Create app/composables/useEnrollments.ts composable for Enrollments CRUD operations
- [ ] T117 [P] [US5] Create app/stores/benefits.ts Pinia store for benefits/enrollments state
- [ ] T118 [US5] Add benefits translations to app/locales/pt-BR.json (benefits.list.title, benefits.enrollment.*, etc.)
- [ ] T119 [US5] Add benefits translations to app/locales/en.json
- [ ] T120 [US5] Implement list benefits API call in app/composables/useBenefits.ts
- [ ] T121 [US5] Implement get benefit by ID API call in app/composables/useBenefits.ts
- [ ] T122 [US5] Implement list enrollments API call with filters in app/composables/useEnrollments.ts
- [ ] T123 [US5] Implement create enrollment API call in app/composables/useEnrollments.ts
- [ ] T124 [US5] Implement approve enrollment API call in app/composables/useEnrollments.ts
- [ ] T125 [US5] Implement deny enrollment API call in app/composables/useEnrollments.ts
- [ ] T126 [US5] Implement record distribution event API call in app/composables/useEnrollments.ts
- [ ] T127 [US5] Wire up EnrollmentForm.vue to select enrollee (person or family) from existing records
- [ ] T128 [US5] Wire up EnrollmentForm.vue to select benefit program from available benefits
- [ ] T129 [US5] Implement enrollment status state machine visualization in EnrollmentStatusBadge.vue (pending, approved, active, cancelled, completed, denied)
- [ ] T130 [US5] Add enrollment type selector (person vs family) in EnrollmentForm.vue
- [ ] T131 [US5] Implement admin approval/denial UI with reason input field in enrollment detail page
- [ ] T132 [US5] Add role-based access control to limit approval actions to admin users
- [ ] T133 [US5] Test benefits list loads correctly
- [ ] T134 [US5] Test create enrollment for person saves with pending status
- [ ] T135 [US5] Test create enrollment for family saves with pending status
- [ ] T136 [US5] Test approve enrollment changes status to approved
- [ ] T137 [US5] Test deny enrollment changes status to denied
- [ ] T138 [US5] Test record distribution event logs correctly
- [ ] T139 [US5] Test cannot enroll same person/family in same benefit twice if already active

**Checkpoint**: At this point, User Stories 1-5 should all work independently (auth + dashboard + people + families + benefits)

---

## Phase 8: User Story 6 - Home Visits & Case Notes (Priority: P6)

**Goal**: Enable scheduling, conducting, and documenting home visits for assessment purposes

**Independent Test**: Users can schedule visits for a person/family, mark visits as completed, record visit notes and observations, and view visit history.

### Implementation for User Story 6

- [ ] T140 [P] [US6] Create app/pages/visits/index.vue visits list view page with filters
- [ ] T141 [P] [US6] Create app/pages/visits/schedule.vue visit scheduling form page
- [ ] T142 [P] [US6] Create app/pages/visits/[id].vue visit detail/notes view page
- [ ] T143 [P] [US6] Create app/components/visits/VisitScheduler.vue component for scheduling UI
- [ ] T144 [P] [US6] Create app/components/visits/VisitNoteEditor.vue component for note taking
- [ ] T145 [P] [US6] Create app/components/visits/VisitTimeline.vue component for visit history display
- [ ] T146 [P] [US6] Create app/components/visits/VisitAttachments.vue component for file uploads
- [ ] T147 [P] [US6] Create app/composables/useVisits.ts composable for Visits CRUD operations
- [ ] T148 [P] [US6] Create app/stores/visits.ts Pinia store for visits list state
- [ ] T149 [US6] Add visits translations to app/locales/pt-BR.json (visits.list.title, visits.schedule.*, etc.)
- [ ] T150 [US6] Add visits translations to app/locales/en.json
- [ ] T151 [US6] Implement list visits API call with filters (upcoming, completed) in app/composables/useVisits.ts
- [ ] T152 [US6] Implement create visit API call in app/composables/useVisits.ts
- [ ] T153 [US6] Implement get visit by ID API call in app/composables/useVisits.ts
- [ ] T154 [US6] Implement mark visit completed API call in app/composables/useVisits.ts
- [ ] T155 [US6] Implement cancel visit API call in app/composables/useVisits.ts
- [ ] T156 [US6] Implement upload visit attachment API call in app/composables/useVisits.ts
- [ ] T157 [US6] Wire up VisitScheduler.vue to select person/family for visit subject
- [ ] T158 [US6] Wire up VisitScheduler.vue to select social worker from user list
- [ ] T159 [US6] Wire up VisitScheduler.vue to select visit type (initial, follow-up, emergency)
- [ ] T160 [US6] Wire up VisitScheduler.vue with DatePicker component for date/time selection
- [ ] T161 [US6] Implement visit notes required validation when marking visit completed in VisitNoteEditor.vue
- [ ] T162 [US6] Implement file upload with size limit (10MB) validation in VisitAttachments.vue
- [ ] T163 [US6] Add visit status visualization (scheduled, completed, cancelled) in visit list
- [ ] T164 [US6] Add ability to create follow-up enrollment from visit notes in visit detail page
- [ ] T165 [US6] Test visits list loads with upcoming visits sorted by date
- [ ] T166 [US6] Test schedule visit saves successfully with all required fields
- [ ] T167 [US6] Test mark visit completed requires notes
- [ ] T168 [US6] Test cancel visit changes status correctly
- [ ] T169 [US6] Test upload visit attachment validates file size
- [ ] T170 [US6] Test visit history displays all past visits for person/family

**Checkpoint**: At this point, User Stories 1-6 should all work independently (auth + dashboard + people + families + benefits + visits)

---

## Phase 9: User Story 7 - Multilingual Interface (Portuguese & English) (Priority: P7)

**Goal**: Enable language switching between Portuguese (BR) and English for all UI text

**Independent Test**: Users can toggle between Portuguese (default) and English using a language selector in the header. All text, labels, buttons, error messages, and notifications display in the selected language.

### Implementation for User Story 7

- [ ] T171 [US7] Complete all remaining pt-BR translations in app/locales/pt-BR.json (ensure 100% coverage)
- [ ] T172 [US7] Complete all remaining en translations in app/locales/en.json (ensure 100% coverage)
- [ ] T173 [US7] Verify language selector in AppHeader.vue switches locale correctly
- [ ] T174 [US7] Verify language preference is persisted in localStorage via i18n cookie
- [ ] T175 [US7] Test all pages render correctly in Portuguese (no missing keys)
- [ ] T176 [US7] Test all pages render correctly in English (no missing keys)
- [ ] T177 [US7] Test validation error messages display in selected language
- [ ] T178 [US7] Test toast notifications display in selected language
- [ ] T179 [US7] Test form labels and placeholders display in selected language
- [ ] T180 [US7] Test breadcrumbs and page titles display in selected language

**Checkpoint**: At this point, User Stories 1-7 should all work with full bilingual support

---

## Phase 10: User Story 8 - Tailwind v4 Migration (Priority: P8) ⚠️ DEFERRED

**Status**: ⚠️ **DEFERRED TO Q2 2026**

**Reason**: Per research.md findings, the Tailwind v4 ecosystem is not yet stable for Nuxt 4 + Vite 7. @nuxtjs/tailwindcss module and @tailwindcss/vite plugin have compatibility issues. Migration will be performed as a separate feature when ecosystem matures.

**Current Approach**: Keep Tailwind CSS v3.4.18 for this feature implementation.

**Tracking**: See TAILWIND_V4_UPGRADE.md for detailed migration plan when ready.

**No tasks generated for this user story** - will be addressed in future feature specification.

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T181 [P] Add error boundary handling for component-level errors in app/error.vue
- [ ] T182 [P] Add 404 error page with translations in app/error.vue
- [ ] T183 [P] Add 403 forbidden page with translations in app/error.vue
- [ ] T184 [P] Add session timeout warning modal 2 minutes before expiry
- [ ] T185 [P] Add optimistic UI updates for all CRUD operations (immediate feedback before API response)
- [ ] T186 [P] Add loading skeletons for all list views (better perceived performance)
- [ ] T187 [P] Add empty state components for all lists (no data yet messages)
- [ ] T188 [P] Implement form auto-save for long forms (people, families) to prevent data loss
- [ ] T189 [P] Add ARIA labels and keyboard navigation for all interactive elements
- [ ] T190 [P] Add focus management for modals and form inputs
- [ ] T191 [P] Verify all images have alt text (accessibility)
- [ ] T192 [P] Add meta tags for SEO (title, description) to all pages
- [ ] T193 [P] Implement lazy loading for heavy components (charts if added)
- [ ] T194 Run Lighthouse audit and verify score > 90
- [ ] T195 Run accessibility audit (WCAG 2.1 Level A minimum)
- [ ] T196 [P] Add JSDoc comments to all composables
- [ ] T197 [P] Add JSDoc comments to all new components
- [ ] T198 Test responsive design on mobile (320px), tablet (768px), desktop (1920px)
- [ ] T199 Test all forms with validation error scenarios
- [ ] T200 Test all API error scenarios (network error, 500, 403, 422)
- [ ] T201 Run production build and verify bundle sizes meet targets (<100KB CSS gzipped)
- [ ] T202 Run production build and verify build time meets targets (<10s)
- [ ] T203 Test session restoration after browser close and reopen
- [ ] T204 Test concurrent editing conflict detection (if implemented)
- [ ] T205 Verify no console.log statements in production build
- [ ] T206 Run `pnpm run lint` and fix all errors
- [ ] T207 Run `pnpm run format` to format all code
- [ ] T208 Run `pnpm run typecheck` and fix all TypeScript errors
- [ ] T209 Update CHANGELOG.md with feature changes
- [ ] T210 Update README.md with new features documentation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-9)**: All depend on Foundational phase completion
  - User Story 1 (P1): Can start after Foundational - No dependencies on other stories
  - User Story 2 (P2): Can start after Foundational - Depends on US1 for authentication context
  - User Story 3 (P3): Can start after Foundational - May integrate with US1/US2 but independently testable
  - User Story 4 (P4): Can start after Foundational - Depends on US3 (needs people to create families)
  - User Story 5 (P5): Can start after Foundational - Depends on US3 and US4 (needs people/families to enroll)
  - User Story 6 (P6): Can start after Foundational - Depends on US3 (needs people/families to visit)
  - User Story 7 (P7): Can start during Foundational - Runs in parallel with all stories
  - User Story 8 (P8): DEFERRED - Not implemented in this feature
- **Polish (Phase 11)**: Depends on all desired user stories being complete

### User Story Dependencies

```
US1 (Auth) → US2 (Dashboard)
US3 (People) → US4 (Families)
US3 (People) + US4 (Families) → US5 (Benefits)
US3 (People) → US6 (Visits)
US7 (i18n) → Can run parallel with all
US8 (Tailwind v4) → DEFERRED
```

**Critical Path**: US1 → US2 → US3 → US4 → US5 → US6

**Parallel Opportunities**: US7 (i18n) can be implemented in parallel with any story

### Within Each User Story

- **Parallel Components**: Components marked [P] can be created in parallel (different files)
- **API Calls**: Composables must be created before pages use them
- **Translations**: Can be added in parallel with component creation
- **Testing**: Should be done after implementation of each feature within the story

### Sequential Within Story

1. Create components/composables/stores (can be parallel)
2. Add translations (can be parallel with step 1)
3. Wire up API calls in composables
4. Wire up UI to composables
5. Test functionality

---

## Parallel Example: User Story 3 (People Management)

```bash
# Launch all components in parallel:
Task: "Create app/pages/people/index.vue list view with table and filters"
Task: "Create app/pages/people/create.vue creation form page"
Task: "Create app/pages/people/[id].vue detail/edit view page"
Task: "Create app/components/people/PersonForm.vue form component"
Task: "Create app/components/people/PersonCard.vue card component"
Task: "Create app/components/people/PersonFilters.vue filters component"
Task: "Create app/composables/usePeople.ts composable"
Task: "Create app/stores/people.ts Pinia store"

# Then sequentially:
Task: "Add people translations to app/locales/pt-BR.json"
Task: "Add people translations to app/locales/en.json"
Task: "Implement list people API call in usePeople.ts"
Task: "Implement create person API call in usePeople.ts"
# ... etc.
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 (Authentication)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Add User Story 6 → Test independently → Deploy/Demo
8. Add User Story 7 → Test independently → Deploy/Demo
9. Each story adds value without breaking previous stories
10. User Story 8 (Tailwind v4) is DEFERRED - not in this release

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Auth - blocking)
3. After US1 complete:
   - Developer A: User Story 2 (Dashboard)
   - Developer B: User Story 7 (i18n setup in parallel)
4. After US2 complete:
   - Developer A: User Story 3 (People)
   - Developer B: Continue US7 (add translations as US3-US6 are built)
5. After US3 complete:
   - Developer A: User Story 4 (Families)
   - Developer B: User Story 6 (Visits)
6. After US4 complete:
   - Developer A: User Story 5 (Benefits)
7. Stories complete and integrate independently

---

## Notes

- **[P] tasks** = different files, no dependencies - can be parallelized
- **[Story] label** maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- **User Story 8 (Tailwind v4)** is DEFERRED per research findings - ecosystem not ready
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Statistics

- **Total Tasks**: 210 (excluding deferred US8)
- **Setup Phase**: 8 tasks
- **Foundational Phase**: 13 tasks
- **User Story 1 (Auth)**: 14 tasks
- **User Story 2 (Dashboard)**: 14 tasks
- **User Story 3 (People)**: 29 tasks
- **User Story 4 (Families)**: 28 tasks
- **User Story 5 (Benefits)**: 33 tasks
- **User Story 6 (Visits)**: 31 tasks
- **User Story 7 (i18n)**: 10 tasks
- **User Story 8 (Tailwind v4)**: 0 tasks (DEFERRED)
- **Polish Phase**: 30 tasks
- **Parallel Opportunities**: 98 tasks marked with [P]
- **MVP Scope** (US1 only): 35 tasks (Setup + Foundational + US1)

---

**Format Validation**: ✅ All tasks follow required checklist format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

**Ready for Implementation**: Run `/speckit.implement` to begin execution
