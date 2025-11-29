# Feature Specification: Complete Application with Tailwind v4 Migration

**Feature Branch**: `001-full-app-tailwind-v4`
**Created**: 2025-11-24
**Status**: Draft
**Input**: User description: "We need this application fully functional and migrated to tailwind v4"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Authentication & Access (Priority: P1)

Users need to securely log in to access the GESCAL social management system and have their session maintained across browser visits.

**Why this priority**: Authentication is the entry point to the entire application. Without it, users cannot access any features. This is the foundation that blocks all other user stories.

**Independent Test**: Users can navigate to login page, enter credentials, successfully authenticate, be redirected to dashboard, close browser, reopen, and still be logged in without re-entering credentials.

**Acceptance Scenarios**:

1. **Given** a user visits the application without authentication, **When** they try to access protected pages, **Then** they are redirected to the login page
2. **Given** a user is on the login page, **When** they enter valid credentials and submit, **Then** they are authenticated and redirected to the dashboard
3. **Given** a user is on the login page, **When** they enter invalid credentials and submit, **Then** they see an error message explaining the failure
4. **Given** an authenticated user closes their browser, **When** they return within 7 days, **Then** they are still logged in and see the dashboard
5. **Given** an authenticated user clicks logout, **When** they confirm, **Then** they are logged out and redirected to the login page
6. **Given** a new user visits the application, **When** they click "Register", **Then** they can create an account with name, email, and password
7. **Given** a user forgot their password, **When** they click "Forgot Password" and enter email, **Then** they receive password reset instructions

---

### User Story 2 - Dashboard Overview & Navigation (Priority: P2)

Users need a centralized dashboard showing key system metrics and quick access to primary modules (People, Families, Benefits, Visits).

**Why this priority**: After authentication, users need orientation and context about the system state. The dashboard provides immediate value and serves as the navigation hub.

**Independent Test**: Authenticated users land on dashboard, see summary statistics (total people, families, benefits, visits), view recent activities, and navigate to any module via sidebar or quick action cards.

**Acceptance Scenarios**:

1. **Given** an authenticated user lands on the dashboard, **When** the page loads, **Then** they see cards displaying total counts for people, families, benefits, and visits
2. **Given** a user is on the dashboard, **When** they view the recent activities section, **Then** they see the last 10 actions performed in the system with timestamps
3. **Given** a user is on the dashboard, **When** they click a quick action card (e.g., "Register New Person"), **Then** they are taken to the appropriate creation form
4. **Given** a user is on any page, **When** they click the sidebar menu items, **Then** they navigate to the corresponding module
5. **Given** a user is on any page, **When** they view the breadcrumbs, **Then** they see their current location and can navigate back to parent pages

---

### User Story 3 - People Management (Priority: P3)

Users need to register, search, view, update, and manage people in the social assistance system.

**Why this priority**: People are the core entity in the social management system. This represents the primary data entry and management workflow.

**Independent Test**: Users can list all registered people with filters (name, CPF, status), create new person records with complete information, view person details, edit existing records, and mark people as inactive.

**Acceptance Scenarios**:

1. **Given** a user navigates to People module, **When** the page loads, **Then** they see a filterable table of all registered people
2. **Given** a user is viewing the people list, **When** they enter search terms (name or CPF), **Then** the list filters in real-time showing matching results
3. **Given** a user clicks "Add New Person", **When** they complete the form with required fields (name, CPF, birth date, address), **Then** a new person is created and appears in the list
4. **Given** a user clicks on a person in the list, **When** the detail page loads, **Then** they see complete person information including documents, contact info, and family relationships
5. **Given** a user is viewing person details, **When** they click "Edit" and modify fields, **Then** the changes are saved and reflected immediately
6. **Given** a user is viewing person details, **When** they click "Mark as Inactive" and confirm, **Then** the person status changes to inactive and they no longer appear in default searches

---

### User Story 4 - Family Management (Priority: P4)

Users need to create family groups, assign members, manage relationships, and track household information.

**Why this priority**: Families are the second core entity, enabling grouped management of people and household-level benefit distribution.

**Independent Test**: Users can create new family records, add/remove family members with defined relationships (head, spouse, child, etc.), view family composition, and manage family address and income data.

**Acceptance Scenarios**:

1. **Given** a user navigates to Families module, **When** the page loads, **Then** they see a list of all registered families with head of household names
2. **Given** a user clicks "Create Family", **When** they select a head of household from registered people and add members, **Then** a new family is created with the specified composition
3. **Given** a user is viewing family details, **When** they click "Add Member", **Then** they can select a person and assign their family role (spouse, child, parent, other)
4. **Given** a user is viewing family details, **When** they update the family address, **Then** the change is saved and reflected for all family members
5. **Given** a user is viewing family details, **When** they remove a member and confirm, **Then** that person is dissociated from the family but remains in the people registry

---

### User Story 5 - Benefits Enrollment & Tracking (Priority: P5)

Users need to enroll people/families in social benefit programs, track enrollment status, and manage benefit lifecycles.

**Why this priority**: Benefits administration is the primary outcome of the social assistance workflow, representing the service delivery aspect.

**Independent Test**: Users can view available benefit programs, enroll a person or family, track enrollment status (pending, approved, active, cancelled), and record benefit distribution events.

**Acceptance Scenarios**:

1. **Given** a user navigates to Benefits module, **When** the page loads, **Then** they see a list of all benefit programs with active enrollment counts
2. **Given** a user selects a person or family, **When** they click "Enroll in Benefit" and choose a program, **Then** an enrollment request is created with pending status
3. **Given** a user views pending enrollments, **When** they click "Approve" or "Deny" with a reason, **Then** the enrollment status changes accordingly and the applicant is notified
4. **Given** a user views active benefits, **When** they filter by benefit type or status, **Then** only matching enrollments are displayed
5. **Given** a user views a benefit enrollment, **When** they record a distribution event (e.g., payment made), **Then** the distribution is logged with date and amount

---

### User Story 6 - Home Visits & Case Notes (Priority: P6)

Users need to schedule, conduct, and document home visits to assess family situations and maintain case records.

**Why this priority**: Visits provide qualitative data and support benefit eligibility decisions, completing the assessment workflow.

**Independent Test**: Users can schedule visits for a person/family, mark visits as completed, record visit notes and observations, and view visit history.

**Acceptance Scenarios**:

1. **Given** a user is viewing a person or family, **When** they click "Schedule Visit", **Then** they can set a visit date, time, type (initial, follow-up, emergency), and assign a social worker
2. **Given** a user views upcoming visits, **When** the list loads, **Then** they see all scheduled visits sorted by date with status indicators
3. **Given** a user completes a visit, **When** they mark it as completed and enter notes, **Then** the visit is archived with timestamped documentation
4. **Given** a user views visit history for a person/family, **When** the page loads, **Then** they see all past visits with dates, social workers, and notes
5. **Given** a user reads visit notes, **When** they identify action items, **Then** they can create follow-up tasks or benefit enrollments directly from the visit record

---

### User Story 7 - Multilingual Interface (Portuguese & English) (Priority: P7)

Users need to switch between Portuguese (BR) and English languages to accommodate different user preferences and accessibility needs.

**Why this priority**: Internationalization ensures the application can serve diverse users and demonstrates professional standards. This is foundational infrastructure that should be built early.

**Independent Test**: Users can toggle between Portuguese (default) and English using a language selector in the header. All text, labels, buttons, error messages, and notifications display in the selected language.

**Acceptance Scenarios**:

1. **Given** a user opens the application, **When** the page loads, **Then** all interface text displays in Portuguese (BR) by default
2. **Given** a user clicks the language selector, **When** they choose English, **Then** all UI text immediately updates to English and the preference is saved
3. **Given** a user has selected English, **When** they close and reopen the browser, **Then** the application still displays in English
4. **Given** a user interacts with forms, **When** validation errors occur, **Then** error messages display in the user's selected language
5. **Given** a user receives notifications, **When** toasts appear, **Then** notification text displays in the user's selected language

---

### User Story 8 - Application Styling with Tailwind v4 (Priority: P8)

The application needs to migrate from Tailwind CSS v3 to v4 to leverage performance improvements, modern configuration approaches, and future-proof styling infrastructure.

**Why this priority**: While functionally transparent to users, this upgrade ensures long-term maintainability, faster build times, smaller bundle sizes, and alignment with modern frontend standards.

**Independent Test**: Developers can run `pnpm run build` and verify build completes 5x faster than v3, CSS bundle is smaller, all existing styles render identically, and configuration uses v4's CSS-first `@theme` approach.

**Acceptance Scenarios**:

1. **Given** the application uses Tailwind v3, **When** migration to v4 is completed, **Then** all existing components render with identical visual appearance
2. **Given** the build process runs, **When** Tailwind v4 compiles styles, **Then** build time decreases by at least 3x compared to v3 baseline
3. **Given** a developer inspects the CSS bundle, **When** production build completes, **Then** the output CSS file size is reduced by at least 20%
4. **Given** a developer modifies a component in dev mode, **When** hot module replacement triggers, **Then** style updates appear in under 50ms
5. **Given** a developer reviews configuration files, **When** they inspect `app/assets/css/main.css`, **Then** theme customization uses `@theme` directive instead of `tailwind.config.ts`
6. **Given** the project has custom utility classes, **When** v4 migration completes, **Then** all custom `.btn-*` classes work without `@layer components` wrapper

---

### Edge Cases

- What happens when a user's session expires while they're filling out a form?
  - System should show a session timeout warning 2 minutes before expiry, allowing the user to extend their session or save their work

- What happens when a user tries to delete a person who is enrolled in active benefits?
  - System should prevent deletion and show an error message explaining active dependencies, requiring benefit cancellation first

- What happens when two users edit the same record simultaneously?
  - System should detect conflicts, show a diff of changes, and allow the user to choose which version to keep or merge changes

- What happens when the API is unreachable (network error)?
  - System should show a friendly error message, cache user input locally, and offer retry options when connection is restored

- What happens when a user uploads a file larger than the allowed limit?
  - System should validate file size client-side before upload, show clear error message with size limits, and prevent the upload attempt

- What happens when a user searches for a person by CPF that doesn't exist?
  - System should show "No results found" with a suggestion to check the CPF or create a new person record

- What happens when a user with limited permissions tries to access admin-only features?
  - System should show a 403 Forbidden page with explanation that their role lacks required permissions

- What happens when Tailwind v4 migration breaks existing custom styles?
  - Development team should run visual regression tests comparing v3 and v4 screenshots to identify and fix discrepancies before deployment

## Requirements *(mandatory)*

### Functional Requirements

#### Authentication & Authorization
- **FR-001**: System MUST provide login page accepting email and password credentials
- **FR-002**: System MUST validate user credentials against backend authentication service
- **FR-003**: System MUST maintain user sessions using JWT tokens with 7-day expiration
- **FR-004**: System MUST persist authentication state in localStorage for session restoration
- **FR-005**: System MUST provide logout functionality that clears tokens and redirects to login
- **FR-006**: System MUST provide user registration page with name, email, password, and confirmation fields
- **FR-007**: System MUST provide password recovery flow with email-based reset links
- **FR-008**: System MUST restrict access to protected routes for unauthenticated users
- **FR-009**: System MUST implement role-based access control for admin, social worker, and viewer roles

#### Dashboard
- **FR-010**: System MUST display dashboard showing total counts of people, families, benefits, and visits
- **FR-011**: System MUST show recent activity feed with the last 10 system actions and timestamps
- **FR-012**: System MUST provide quick action cards for common tasks (register person, create family, schedule visit)
- **FR-013**: System MUST display user profile information in the header (name, role, avatar)

#### Navigation & Layout
- **FR-014**: System MUST provide collapsible sidebar navigation with module links (Dashboard, People, Families, Benefits, Visits)
- **FR-015**: System MUST display breadcrumb navigation showing current page hierarchy
- **FR-016**: System MUST provide page titles and descriptions for each view
- **FR-017**: System MUST display application footer with version information and support links

#### People Management
- **FR-018**: System MUST provide list view of all registered people with pagination (25 per page)
- **FR-019**: System MUST allow filtering people by name, CPF, and status (active/inactive)
- **FR-020**: System MUST provide debounced search with 300ms delay for real-time filtering
- **FR-021**: System MUST provide creation form for new people with fields: name, CPF, RG, birth date, gender, address, phone, email
- **FR-022**: System MUST validate CPF format and uniqueness before allowing person creation
- **FR-023**: System MUST display person detail page showing complete profile information
- **FR-024**: System MUST allow editing person information with same validation as creation
- **FR-025**: System MUST allow marking people as inactive with confirmation dialog
- **FR-026**: System MUST prevent permanent deletion of people with active benefit enrollments

#### Family Management
- **FR-027**: System MUST provide list view of all families with head of household names
- **FR-028**: System MUST allow creating families by selecting a head of household from registered people
- **FR-029**: System MUST allow adding family members with relationship types (head, spouse, child, parent, sibling, other)
- **FR-030**: System MUST validate that each family has exactly one head of household
- **FR-031**: System MUST display family composition with member names, ages, and relationships
- **FR-032**: System MUST allow editing family address and demographic information
- **FR-033**: System MUST allow removing family members with confirmation
- **FR-034**: System MUST calculate and display total family income from individual member incomes

#### Benefits Management
- **FR-035**: System MUST display list of all benefit programs with descriptions and eligibility criteria
- **FR-036**: System MUST allow enrolling a person or family in a benefit program
- **FR-037**: System MUST track enrollment status (pending, approved, active, cancelled, completed)
- **FR-038**: System MUST allow administrators to approve or deny pending enrollments with reasons
- **FR-039**: System MUST display active benefits for a person/family on their profile page
- **FR-040**: System MUST allow recording benefit distribution events (payment, delivery) with dates and amounts
- **FR-041**: System MUST prevent enrolling the same person/family in the same benefit twice if already active

#### Visits Management
- **FR-042**: System MUST allow scheduling visits with date, time, type (initial, follow-up, emergency), and assigned social worker
- **FR-043**: System MUST display upcoming visits sorted by date with status indicators
- **FR-044**: System MUST allow marking visits as completed with note entry
- **FR-045**: System MUST display visit history for each person/family with all past visits
- **FR-046**: System MUST allow attaching photos and documents to visit records
- **FR-047**: System MUST allow creating follow-up tasks or benefit enrollments from visit records

#### Internationalization
- **FR-048**: System MUST support Portuguese (BR) and English languages
- **FR-049**: System MUST default to Portuguese (BR) on first load
- **FR-050**: System MUST provide language selector in application header
- **FR-051**: System MUST persist language preference in localStorage
- **FR-052**: System MUST translate all UI text, labels, buttons, error messages, and notifications
- **FR-053**: System MUST use semantic translation keys (e.g., `people.list.title` not `label1`)

#### Error Handling & User Feedback
- **FR-054**: System MUST display toast notifications for success and error messages
- **FR-055**: System MUST show loading indicators during asynchronous operations
- **FR-056**: System MUST display user-friendly error messages for API failures
- **FR-057**: System MUST provide form validation feedback at field and form levels
- **FR-058**: System MUST show confirmation dialogs for destructive actions (delete, cancel)

#### Tailwind v4 Migration
- **FR-059**: System MUST migrate from Tailwind CSS v3.4.18 to v4.x
- **FR-060**: System MUST replace `@tailwind` directives with `@import "tailwindcss"`
- **FR-061**: System MUST convert theme customization from `tailwind.config.ts` to CSS `@theme` directive
- **FR-062**: System MUST update deprecated utilities (bg-opacity-*, text-opacity-*, flex-shrink-*, flex-grow-*, overflow-ellipsis)
- **FR-063**: System MUST remove PostCSS configuration if using @tailwindcss/vite plugin
- **FR-064**: System MUST maintain visual parity with v3 styling (zero visual regressions)

### Key Entities

- **User**: Represents system users with authentication credentials, roles (admin, social_worker, viewer), and profile information
- **Person**: Core entity representing individuals in the social assistance system with personal information, documents (CPF, RG), contact details, and status
- **Family**: Groups of related people forming a household, with designated head of household, address, and total income calculation
- **FamilyMember**: Junction entity linking Person to Family with relationship type (head, spouse, child, parent, sibling, other)
- **Benefit**: Social assistance programs available for enrollment (e.g., Bolsa Família, food assistance) with eligibility criteria
- **Enrollment**: Records person/family participation in a benefit with status, approval dates, and distribution history
- **Visit**: Scheduled or completed home visits to assess family situations, with date, type, assigned social worker, and case notes
- **VisitNote**: Documentation of observations and assessments from visits, supporting benefit eligibility decisions

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete login process in under 10 seconds from page load to dashboard display
- **SC-002**: Users can register a new person with complete information in under 2 minutes
- **SC-003**: Search and filter operations return results in under 1 second for databases with up to 10,000 people
- **SC-004**: Application supports 100 concurrent users without performance degradation
- **SC-005**: Page navigation transitions complete in under 300ms (excluding API data fetching)
- **SC-006**: 95% of form validations provide instant feedback within 100ms of user input
- **SC-007**: Application displays correctly on mobile (320px), tablet (768px), and desktop (1920px) screen sizes
- **SC-008**: Production CSS bundle size is under 100KB gzipped after Tailwind v4 migration
- **SC-009**: Full production build completes in under 10 seconds on standard developer machine
- **SC-010**: Hot module replacement (HMR) updates in dev mode complete in under 100ms
- **SC-011**: All UI components maintain visual consistency across Portuguese and English languages (no layout breaks)
- **SC-012**: Users can switch languages and see updates applied across the entire interface in under 500ms
- **SC-013**: Application maintains usability with 90% of actions completing successfully on first attempt
- **SC-014**: Session timeout warnings appear 2 minutes before expiration, reducing unexpected logouts by 80%
- **SC-015**: Zero visual regressions between Tailwind v3 and v4 versions (automated visual testing)

## Assumptions *(informational)*

1. **Backend API Readiness**: We assume the GESCAL API (gescal-api) is already implemented and provides all necessary endpoints for authentication, CRUD operations on entities, and JSON:API 1.0 compliant responses.

2. **Authentication Method**: We assume JWT-based authentication with token refresh capabilities. Tokens are stored in localStorage (trade-off: XSS risk vs. CSRF protection and mobile app compatibility).

3. **Browser Support**: We assume modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+) with JavaScript enabled. No Internet Explorer support required.

4. **Network Conditions**: We assume reasonably stable internet connectivity (3G or better). Offline mode and progressive web app features are out of scope for this feature.

5. **File Upload Limits**: We assume maximum file upload size of 10MB for documents and photos attached to visits or person records.

6. **Pagination Defaults**: We assume 25 items per page as the default pagination size for all list views, with options for 50 and 100 items per page.

7. **Data Retention**: We assume people and families marked as "inactive" are soft-deleted (flagged but not removed from database) to maintain historical records and benefit history.

8. **Role Definitions**:
   - **Admin**: Full access to all features, user management, and system configuration
   - **Social Worker**: Can manage people, families, benefits, and visits but cannot manage users or system settings
   - **Viewer**: Read-only access to view records but cannot create, edit, or delete

9. **Benefit Enrollment Workflow**: We assume a two-step process: (1) social worker creates enrollment request as "pending", (2) admin reviews and approves/denies. Auto-approval is not in scope.

10. **Visit Types**:
    - **Initial**: First visit to assess family situation and benefit eligibility
    - **Follow-up**: Periodic check-in for active benefit recipients
    - **Emergency**: Urgent response to reported crisis or vulnerability

11. **Translation Coverage**: We assume all user-facing text is translatable. System log messages and developer debugging output may remain in English.

12. **Tailwind v4 Ecosystem**: We assume by the time of implementation, @nuxtjs/tailwindcss module or @tailwindcss/vite plugin will have stable Nuxt 4 + Vite 7 support. If not, the migration may be deferred per TAILWIND_V4_UPGRADE.md guidance.

13. **Performance Baseline**: We assume current v3 build time and bundle size as baseline for v4 comparison metrics (v3: ~1.5s build, ~100KB CSS).

14. **Accessibility Standards**: We assume WCAG 2.1 Level A compliance as minimum requirement, with Level AA as target for future enhancements (not blocking this feature).

15. **Notification Persistence**: We assume toast notifications are transient (auto-dismiss after 5 seconds) and not persisted. Permanent notification history is out of scope.
