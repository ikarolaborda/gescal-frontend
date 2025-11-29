<!--
SYNC IMPACT REPORT
===================
Version Change: Initial → 1.0.0
Rationale: First constitution version for GESCAL Frontend project

Modified Principles:
- Created all principles from template (initial creation)

Added Sections:
- Core Principles (5 principles defined)
- Development Standards
- Quality Gates
- Governance

Templates Status:
✅ spec-template.md - Reviewed (no changes needed, constitution-agnostic user story focus)
✅ plan-template.md - Reviewed (constitution check placeholder already present)
✅ tasks-template.md - Reviewed (aligns with user story and priority approach)

Follow-up TODOs:
- None - all placeholders resolved
-->

# GESCAL Frontend Constitution

## Core Principles

### I. Component-First Architecture

Every UI feature starts as a reusable component. Components MUST be:
- Self-contained with clear, single responsibilities
- Independently testable and documented
- Located in `app/components/` with semantic naming (e.g., `ui/Button.vue`, `layout/AppHeader.vue`)
- Written using Vue 3 Composition API with `<script setup>` syntax
- Typed with TypeScript for props, emits, and exposed methods

**Rationale**: Reusability reduces duplication, accelerates development, and ensures consistent UX across the application. The Composition API maximizes code reuse through composables.

### II. Composable-Driven Logic

Business logic, API interactions, and state transformations MUST be extracted into composables. Composables MUST:
- Follow the `use*` naming convention (e.g., `useAuth`, `useFamilies`)
- Be placed in `app/composables/` directory
- Return reactive state, computed properties, and methods
- Handle side effects (API calls, localStorage) internally
- Be framework-agnostic where possible for potential reusability

**Rationale**: Composables separate concerns, enable logic reuse across components, and simplify testing by isolating business logic from presentation.

### III. State Management with Pinia

Global application state MUST be managed through Pinia stores. Stores MUST:
- Use the setup store syntax (not options API)
- Be placed in `app/stores/` with domain-based naming (e.g., `auth.ts`, `families.ts`)
- Export typed state, getters, and actions
- Handle API communication through composables, not directly
- Persist critical state (auth tokens, user preferences) using `pinia-plugin-persistedstate` or equivalent

**Rationale**: Centralized state management prevents prop drilling, ensures predictable state mutations, and provides devtools integration for debugging.

### IV. Internationalization (i18n) First

All user-facing text MUST be externalized for translation. Implementation MUST:
- Use `@nuxtjs/i18n` or equivalent Vue i18n integration
- Support Portuguese (BR) as the primary language
- Prepare for English translation (all keys structured for multi-language)
- Place translations in `app/locales/{pt-BR,en}.json` or per-module structure
- Use semantic keys (e.g., `auth.login.title`, not generic `label1`)

**Rationale**: Internationalization as an afterthought is costly. Structuring from day one enables future expansion and demonstrates professional UX standards.

### V. Multi-Environment Configuration

Environment-specific settings (API URLs, feature flags) MUST be managed through Nuxt runtime config. Configuration MUST:
- Use `runtimeConfig` in `nuxt.config.ts` for all environment variables
- Never hardcode URLs, API keys, or environment-specific values in components
- Provide sensible defaults for local development
- Document required environment variables in `.env.example`
- Use typed access through `useRuntimeConfig()` composable

**Rationale**: Hard-coded configuration creates deployment fragility and security risks. Centralized configuration enables seamless multi-environment deployments (dev, staging, production).

## Development Standards

### Technology Constraints

- **Framework**: Nuxt 3.14+ (Vue 3.5+)
- **Language**: TypeScript 5.3+ with strict mode enabled
- **State**: Pinia 2.2+ (setup stores only)
- **Styling**: Tailwind CSS v3.4+ (migration to v4 planned - see TAILWIND_V4_UPGRADE.md)
- **HTTP**: Axios 1.7+ for API communication
- **Build**: Vite 6.0+

### Code Quality Standards

1. **TypeScript Strict Mode**: All code MUST pass `strict: true` compilation
2. **Linting**: Code MUST pass ESLint rules defined in `.eslintrc.js`
3. **Formatting**: Use Prettier with project configuration (`.prettierrc`)
4. **File Organization**:
   - Components: `app/components/{domain}/{ComponentName}.vue`
   - Composables: `app/composables/use{Feature}.ts`
   - Stores: `app/stores/{domain}.ts`
   - Pages: `app/pages/{route}.vue`
   - Layouts: `app/layouts/{layoutName}.vue`

### API Integration Standards

- All API calls MUST go through composables (e.g., `useApiClient`, `useFamilies`)
- Use Axios instance with interceptors for auth tokens and error handling
- API base URL MUST be configurable via `runtimeConfig.public.apiBase`
- Handle loading states, errors, and empty states consistently across the app
- Use Zod or similar for runtime API response validation

## Quality Gates

### Pre-Implementation

- **Component Reuse Check**: Before creating a new component, verify no existing component can be extended
- **Composable Extraction**: If logic spans >50 lines or is used in 2+ components, extract to composable
- **Type Safety**: All props, emits, and store state MUST have explicit TypeScript types
- **i18n Keys**: Verify all user-facing text uses translation keys, not hardcoded strings

### Pre-Commit

- `pnpm run lint` MUST pass without errors
- `pnpm run format` MUST be executed
- `pnpm run typecheck` MUST pass (when enabled post-vue-tsc installation)
- No `console.log` statements in committed code (use proper logging utilities)

### Pre-PR

- All new components MUST have usage documentation (JSDoc or README in component folder)
- Breaking changes to shared components MUST be documented in CHANGELOG or PR description
- Accessibility: Interactive elements MUST have keyboard navigation and ARIA labels where applicable

## Governance

### Amendment Process

1. Propose change in issue or RFC document referencing specific principle
2. Discuss trade-offs and alternatives with team/stakeholders
3. Update constitution version following semantic versioning:
   - **MAJOR**: Removing or fundamentally changing a principle (e.g., switching from Pinia to Vuex)
   - **MINOR**: Adding new principle or section (e.g., adding accessibility principle)
   - **PATCH**: Clarifications, typo fixes, non-semantic updates
4. Update dependent templates (spec-template.md, plan-template.md, tasks-template.md)
5. Commit with message format: `docs: amend constitution to vX.Y.Z - [brief change summary]`

### Compliance Review

- Constitution check MUST be performed during `/speckit.plan` Phase 0 and Phase 1
- Any violations (e.g., creating non-reusable components, hardcoding config) MUST be justified in plan.md Complexity Tracking section
- Pull requests SHOULD include constitution compliance verification as part of review checklist

### Versioning Policy

Constitution versions follow semantic versioning:
- Documented in `Version` line at end of this file
- `RATIFICATION_DATE`: Date of initial adoption
- `LAST_AMENDED_DATE`: Date of most recent change (ISO 8601 format YYYY-MM-DD)

### Living Document

This constitution evolves with the project. Principles may be:
- **Added**: When new patterns emerge as critical (e.g., adding animation performance principles)
- **Refined**: When ambiguity causes inconsistent interpretation
- **Deprecated**: When technology shifts make a principle obsolete (document reason in git history)

**Version**: 1.0.0 | **Ratified**: 2025-11-24 | **Last Amended**: 2025-11-24
