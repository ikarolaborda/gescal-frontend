# Research: Complete Application with Tailwind v4 Migration

**Feature**: 001-full-app-tailwind-v4
**Date**: 2025-11-24
**Status**: Completed

This document consolidates research findings for implementing the GESCAL Frontend application with Tailwind v4 migration.

---

## 1. Tailwind v4 Migration Strategy

### Current Ecosystem Status

**Decision**: **Defer Tailwind v4 migration until ecosystem stabilizes** (Q2 2026 estimated)

**Rationale**:
Based on web research and existing `TAILWIND_V4_UPGRADE.md`:

- **@nuxtjs/tailwindcss v6.14.0**: Not yet fully compatible with Tailwind v4. GitHub issues #820 and #919 indicate ongoing work.
- **@tailwindcss/vite plugin**: Incompatible with Vite 7.2.4 (expects ^5.2.0 || ^6). Causes "Cannot convert undefined or null to object" errors.
- **nuxt-tailwindcss4 experimental module**: Marked as "temporary to experiment things," not production-ready.
- **@nuxt/ui module**: Handles Tailwind v4 automatically but introduces dependency on entire UI framework.

**Current Approach for This Feature**:
- **Keep Tailwind CSS v3.4.18** for stability and ecosystem compatibility
- Document v4 upgrade path in `TAILWIND_V4_UPGRADE.md` (already exists)
- Monitor GitHub issues for module maturity
- Plan v4 migration as separate feature when @nuxtjs/tailwindcss or @tailwindcss/vite officially support Nuxt 4 + Vite 7

**Alternatives Considered**:
1. **Use @tailwindcss/vite directly**: Rejected due to Vite 7 incompatibility causing build failures
2. **Adopt @nuxt/ui**: Rejected to avoid coupling to specific UI framework (constitution requires custom components)
3. **Use experimental nuxt-tailwindcss4**: Rejected due to "experimental" status and production risk

**Key v4 Differences (for future migration)**:
- **Configuration**: CSS-first with `@theme` directive instead of `tailwind.config.ts`
- **Engine**: Rust-based Oxide engine (5x faster builds, 100x faster incremental)
- **Directives**: Replace `@tailwind base/components/utilities` with `@import "tailwindcss"`
- **PostCSS**: Optional (not needed with @tailwindcss/vite)
- **Deprecated utilities**: `bg-opacity-*` → `bg-black/*`, `flex-shrink-*` → `shrink-*`, `overflow-ellipsis` → `text-ellipsis`

**Action Items for This Feature**:
- ✅ Keep v3.4.18 configuration in `tailwind.config.ts`
- ✅ Use PostCSS with `postcss.config.js`
- ✅ Keep `@tailwind` directives in `app/assets/css/main.css`
- ✅ Build all components to be v4-compatible (avoid deprecated utilities)
- ❌ Do NOT attempt v4 migration in this feature

---

## 2. i18n Integration Patterns

### Selected Approach

**Decision**: **Use @nuxtjs/i18n v9 with Composition API and separate i18n.config.ts**

**Rationale**:
- Official Nuxt module with Nuxt 4 compatibility
- Vue I18n v11 (latest) with tree-shakable Legacy API
- TypeScript support with auto-generated types
- Hot Module Replacement (HMR) in dev mode
- Runtime-only builds (message compiler tree-shaken)

**Configuration Structure**:

#### `nuxt.config.ts`:
```typescript
export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],

  i18n: {
    vueI18n: './i18n.config.ts',
    locales: [
      { code: 'pt-BR', language: 'pt-BR', name: 'Português (BR)', file: 'pt-BR.json' },
      { code: 'en', language: 'en', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'pt-BR',
    strategy: 'no_prefix', // URLs without locale prefix (default PT-BR)
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false
    },
    langDir: 'locales/',
    lazy: false, // Pre-load all locales (small app, 2 languages)
    types: 'composition', // Generate types for Composition API
    compilation: {
      strictMessage: false, // Allow HTML in messages
      escapeHtml: false
    }
  }
})
```

#### `i18n.config.ts`:
```typescript
export default defineI18nConfig(() => ({
  legacy: false, // Use Composition API (recommended)
  locale: 'pt-BR',
  fallbackLocale: 'en',
  missingWarn: false,
  fallbackWarn: false,
  silentTranslationWarn: true,
  silentFallbackWarn: true
}))
```

**Translation Key Naming Convention**:

Use **semantic, hierarchical keys** following pattern: `{module}.{page}.{element}.{variant}`

Examples:
```json
{
  "common": {
    "actions": {
      "save": "Salvar",
      "cancel": "Cancelar",
      "delete": "Excluir",
      "edit": "Editar",
      "create": "Criar",
      "search": "Pesquisar"
    },
    "labels": {
      "name": "Nome",
      "email": "E-mail",
      "phone": "Telefone",
      "address": "Endereço",
      "status": "Status"
    }
  },
  "auth": {
    "login": {
      "title": "Entrar no Sistema",
      "subtitle": "Acesse sua conta",
      "email_placeholder": "Digite seu e-mail",
      "password_placeholder": "Digite sua senha",
      "submit": "Entrar",
      "forgot_password": "Esqueceu sua senha?",
      "register_link": "Criar nova conta"
    },
    "register": {
      "title": "Criar Conta",
      "submit": "Cadastrar"
    }
  },
  "people": {
    "list": {
      "title": "Pessoas Cadastradas",
      "search_placeholder": "Buscar por nome ou CPF",
      "create_button": "Cadastrar Nova Pessoa",
      "empty_state": "Nenhuma pessoa encontrada"
    },
    "form": {
      "title_create": "Cadastrar Pessoa",
      "title_edit": "Editar Pessoa",
      "fields": {
        "cpf": "CPF",
        "rg": "RG",
        "birth_date": "Data de Nascimento",
        "gender": "Gênero"
      },
      "validation": {
        "cpf_invalid": "CPF inválido",
        "cpf_required": "CPF é obrigatório"
      }
    }
  }
}
```

**Locale File Structure**:
- **Flat structure** (`app/locales/pt-BR.json`, `app/locales/en.json`)
- Single file per locale (not per-module) for small app
- Nest keys by module for organization
- Share `common` keys across modules

**Language Switching Implementation**:

Component in `AppHeader.vue`:
```vue
<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
const availableLocales = computed(() => locales.value.filter((i) => i.code !== locale.value))

const switchLocale = (code: string) => {
  setLocale(code)
}
</script>

<template>
  <Select v-model="locale" @change="switchLocale">
    <option v-for="loc in availableLocales" :key="loc.code" :value="loc.code">
      {{ loc.name }}
    </option>
  </Select>
</template>
```

**Usage in Components**:
```vue
<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <h1>{{ t('people.list.title') }}</h1>
  <Button>{{ t('common.actions.create') }}</Button>
</template>
```

**Alternatives Considered**:
1. **Per-module locale files**: Rejected (adds complexity for 2 languages)
2. **Route-based strategy (prefix URLs)**: Rejected (PT-BR default, no need for `/pt-BR/` prefix)
3. **vue-i18n directly without module**: Rejected (lose Nuxt integrations like auto-imports)

**RTL Considerations** (Future-proofing):
- Not needed for PT-BR/EN (LTR languages)
- If adding Arabic/Hebrew: set `dir: 'rtl'` in locale config
- Use logical CSS properties (`margin-inline-start` not `margin-left`)

---

## 3. Page Architecture Patterns

### CRUD Page Structure

**Decision**: **List-Create-Detail pattern with composable-driven state**

**Pattern**:
```text
/people
├── index.vue           # List view (table + filters + pagination)
├── create.vue          # Creation form (standalone page)
└── [id].vue            # Detail view with edit mode toggle
```

**List Page Pattern** (`/people/index.vue`):

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'default'
})

const { t } = useI18n()
const { data, pending, error, refresh } = usePeople()
const { filters, search, applyFilters } = useFilter()
const { page, pageSize, total, goToPage } = usePagination()

const filteredPeople = computed(() => {
  let result = data.value || []
  if (search.value) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(search.value.toLowerCase()) ||
      p.cpf.includes(search.value)
    )
  }
  return result
})
</script>

<template>
  <div>
    <PageTitle :title="t('people.list.title')" />
    <PersonFilters v-model:search="search" @apply="applyFilters" />
    <Table :data="filteredPeople" :columns="columns" :loading="pending" />
    <Pagination :page="page" :total="total" :page-size="pageSize" @change="goToPage" />
  </div>
</template>
```

**Create Page Pattern** (`/people/create.vue`):

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const { t } = useI18n()
const { create, creating } = usePeople()
const { formData, errors, validate, submit } = useForm({
  schema: personSchema, // Zod schema
  onSubmit: async (data) => {
    await create(data)
    await navigateTo('/people')
  }
})
</script>

<template>
  <div>
    <PageTitle :title="t('people.form.title_create')" />
    <PersonForm v-model="formData" :errors="errors" :loading="creating" @submit="submit" />
  </div>
</template>
```

**Detail Page Pattern** (`/people/[id].vue`):

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const route = useRoute()
const { data: person, pending, refresh } = usePerson(route.params.id)
const editing = ref(false)

const toggleEdit = () => {
  editing.value = !editing.value
}
</script>

<template>
  <div>
    <PageTitle :title="person?.name" />
    <PersonCard v-if="!editing" :person="person" @edit="toggleEdit" />
    <PersonForm v-else :model-value="person" @submit="handleUpdate" @cancel="toggleEdit" />
  </div>
</template>
```

**Form Validation with Zod**:

```typescript
// app/schemas/person.ts
import { z } from 'zod'

export const personSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'CPF inválido'),
  rg: z.string().optional(),
  birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida'),
  email: z.string().email('E-mail inválido').optional(),
  phone: z.string().optional(),
  address: z.object({
    street: z.string(),
    number: z.string(),
    city: z.string(),
    state: z.string(),
    zip_code: z.string()
  }).optional()
})

export type PersonFormData = z.infer<typeof personSchema>
```

**Optimistic UI Updates**:

```typescript
// app/composables/usePeople.ts
export const usePeople = () => {
  const people = ref<Person[]>([])
  const { $api } = useNuxtApp()

  const create = async (data: PersonFormData) => {
    const tempId = `temp-${Date.now()}`
    const optimisticPerson = { ...data, id: tempId, status: 'active' }

    // Optimistic update
    people.value.push(optimisticPerson)

    try {
      const created = await $api.post<Person>('/people', data)
      // Replace temp with real
      const index = people.value.findIndex(p => p.id === tempId)
      if (index !== -1) people.value[index] = created.data
    } catch (error) {
      // Rollback on error
      people.value = people.value.filter(p => p.id !== tempId)
      throw error
    }
  }

  return { people, create }
}
```

**Error Boundary Strategy**:

Use global error handling via Nuxt's `app/error.vue`:

```vue
<script setup lang="ts">
const props = defineProps<{
  error: { statusCode: number; message: string }
}>()

const { t } = useI18n()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout name="error">
    <div v-if="error.statusCode === 404">
      <h1>{{ t('errors.404.title') }}</h1>
      <p>{{ t('errors.404.message') }}</p>
    </div>
    <div v-else-if="error.statusCode === 403">
      <h1>{{ t('errors.403.title') }}</h1>
      <p>{{ t('errors.403.message') }}</p>
    </div>
    <div v-else>
      <h1>{{ t('errors.500.title') }}</h1>
      <p>{{ error.message }}</p>
    </div>
    <Button @click="handleError">{{ t('common.actions.go_home') }}</Button>
  </NuxtLayout>
</template>
```

**Loading State Management**:

Unified loading states via composable:

```typescript
// app/composables/useLoadingState.ts
export const useLoadingState = () => {
  const loading = ref(false)
  const error = ref<Error | null>(null)

  const withLoading = async <T>(fn: () => Promise<T>): Promise<T> => {
    loading.value = true
    error.value = null
    try {
      return await fn()
    } catch (e) {
      error.value = e as Error
      throw e
    } finally {
      loading.value = false
    }
  }

  return { loading, error, withLoading }
}
```

**Alternatives Considered**:
1. **Single-page CRUD (modal-based creation)**: Rejected (constitution requires separate pages for better UX)
2. **Separate edit page (`/people/[id]/edit`)**: Rejected (toggle pattern simpler for this use case)
3. **Global Pinia store for all entities**: Rejected (prefer composable pattern per constitution)

---

## 4. API Contract Design

### JSON:API 1.0 Implementation

**Decision**: **Page-based pagination with filter query parameters and includes for relationships**

**Pagination Strategy**:

**Page-based** (not cursor-based):
- Simpler for frontend (jump to any page)
- Better for UI with page numbers
- Sufficient for datasets up to 10,000 records

Query parameters:
```
GET /api/v1/people?page[number]=2&page[size]=25
```

Response structure:
```json
{
  "data": [
    {
      "type": "people",
      "id": "123",
      "attributes": { "name": "João Silva", "cpf": "123.456.789-00" },
      "relationships": {
        "family": { "data": { "type": "families", "id": "456" } }
      }
    }
  ],
  "meta": {
    "total": 250,
    "page": {
      "current": 2,
      "size": 25,
      "total": 10
    }
  },
  "links": {
    "self": "/api/v1/people?page[number]=2&page[size]=25",
    "first": "/api/v1/people?page[number]=1&page[size]=25",
    "last": "/api/v1/people?page[number]=10&page[size]=25",
    "prev": "/api/v1/people?page[number]=1&page[size]=25",
    "next": "/api/v1/people?page[number]=3&page[size]=25"
  }
}
```

**Filtering Syntax**:

Use `filter[{field}]` pattern:
```
GET /api/v1/people?filter[name]=João&filter[status]=active
```

For search (multiple fields):
```
GET /api/v1/people?filter[search]=João
```
(Backend searches across name, CPF, RG)

**Includes (Relationships)**:

Use `include` parameter for eager loading:
```
GET /api/v1/people/123?include=family,family.members
```

Response with included resources:
```json
{
  "data": {
    "type": "people",
    "id": "123",
    "attributes": { "name": "João Silva" },
    "relationships": {
      "family": { "data": { "type": "families", "id": "456" } }
    }
  },
  "included": [
    {
      "type": "families",
      "id": "456",
      "attributes": { "address": "Rua ABC, 123" },
      "relationships": {
        "members": { "data": [
          { "type": "people", "id": "123" },
          { "type": "people", "id": "789" }
        ]}
      }
    },
    {
      "type": "people",
      "id": "789",
      "attributes": { "name": "Maria Silva" }
    }
  ]
}
```

**Sparse Fieldsets** (Optional Optimization):

Request only needed fields:
```
GET /api/v1/people?fields[people]=name,cpf,status&page[size]=50
```

Reduces payload size for list views.

**Error Response Format**:

```json
{
  "errors": [
    {
      "status": "422",
      "title": "Validation Error",
      "detail": "CPF já cadastrado no sistema",
      "source": { "pointer": "/data/attributes/cpf" }
    }
  ]
}
```

**Frontend Composable Implementation**:

```typescript
// app/composables/usePagination.ts
export const usePagination = () => {
  const page = ref(1)
  const pageSize = ref(25)
  const total = ref(0)

  const buildPageParams = () => ({
    'page[number]': page.value,
    'page[size]': pageSize.value
  })

  const updateFromMeta = (meta: any) => {
    total.value = meta.total
    page.value = meta.page.current
    pageSize.value = meta.page.size
  }

  return { page, pageSize, total, buildPageParams, updateFromMeta }
}

// app/composables/usePeople.ts
export const usePeople = () => {
  const { page, pageSize, buildPageParams, updateFromMeta } = usePagination()
  const { filters, buildFilterParams } = useFilter()

  const { data, pending, error, refresh } = useAsyncData(
    'people',
    async () => {
      const params = {
        ...buildPageParams(),
        ...buildFilterParams(),
        include: 'family'
      }
      const response = await $api.get('/people', { params })
      updateFromMeta(response.meta)
      return response.data
    },
    { watch: [page, pageSize, filters] }
  )

  return { data, pending, error, refresh, page, total }
}
```

**Alternatives Considered**:
1. **Cursor-based pagination**: Rejected (page numbers better for UI, no infinite scroll needed)
2. **GraphQL instead of JSON:API**: Rejected (backend already implements JSON:API)
3. **Custom pagination format**: Rejected (JSON:API spec provides standard)

---

## 5. Performance Optimization

### Code-Splitting Strategy

**Decision**: **Route-based automatic splitting + manual component lazy loading for heavy components**

**Automatic Route Splitting** (Nuxt default):
- Each page in `app/pages/` automatically code-split
- Lazy-loaded when user navigates to route
- No configuration needed

**Manual Component Lazy Loading**:

For heavy components (charts, rich text editors, complex widgets):

```vue
<script setup lang="ts">
const VisitTimeline = defineAsyncComponent(() => import('~/components/visits/VisitTimeline.vue'))
const RichTextEditor = defineAsyncComponent(() => import('~/components/ui/RichTextEditor.vue'))
</script>

<template>
  <Suspense>
    <template #default>
      <VisitTimeline :visits="visits" />
    </template>
    <template #fallback>
      <Loading />
    </template>
  </Suspense>
</template>
```

**Bundle Analysis**:

Add to `package.json`:
```json
{
  "scripts": {
    "analyze": "nuxt build --analyze"
  }
}
```

Generates bundle visualization with rollup-plugin-visualizer.

**Image Optimization** (Future Enhancement):

Use `@nuxt/image` module (not required for MVP - no images in spec):
```vue
<NuxtImg src="/avatar.jpg" width="200" height="200" format="webp" loading="lazy" />
```

Auto-generates responsive sizes and formats.

**Lazy Loading Patterns**:

```vue
<!-- Lazy load below-the-fold content -->
<LazyBenefitsList v-if="showBenefits" />

<!-- Intersection observer-based lazy loading -->
<script setup lang="ts">
const benefitsVisible = ref(false)
const benefitsRef = ref<HTMLElement>()

onMounted(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      benefitsVisible.value = true
      observer.disconnect()
    }
  })
  if (benefitsRef.value) observer.observe(benefitsRef.value)
})
</script>

<template>
  <div ref="benefitsRef">
    <BenefitsList v-if="benefitsVisible" />
  </div>
</template>
```

**Nuxt Performance Features Used**:
- ✅ Automatic route code-splitting
- ✅ Auto-imported components (tree-shaken)
- ✅ CSS code-splitting per route
- ✅ Composables auto-imports (tree-shaken)
- ✅ Vite HMR for fast dev experience
- ✅ Optimized production builds with Vite

**Performance Monitoring**:

Add Lighthouse CI to measure:
- First Contentful Paint (target: <1.5s)
- Time to Interactive (target: <3s)
- Total Blocking Time (target: <200ms)
- Lighthouse Score (target: >90)

**Alternatives Considered**:
1. **Aggressive lazy loading of all components**: Rejected (adds complexity, minimal benefit for small components)
2. **Server-side rendering (SSR)**: Deferred (SPA sufficient for authenticated app, SSR adds deployment complexity)
3. **Service Worker caching**: Deferred (offline support out of scope per spec assumptions)

---

## Summary of Key Decisions

| Area | Decision | Rationale |
|------|----------|-----------|
| **Tailwind CSS** | Keep v3.4.18, defer v4 to Q2 2026 | Ecosystem not ready (@nuxtjs/tailwindcss incompatible) |
| **i18n Module** | @nuxtjs/i18n v9 with Composition API | Official module, TypeScript support, HMR |
| **Locale Structure** | Flat files (pt-BR.json, en.json) | Simple for 2 languages, semantic nested keys |
| **Page Pattern** | List-Create-Detail with composables | Constitution-compliant, clean separation |
| **Form Validation** | Zod schemas | Type-safe, runtime validation, composable integration |
| **API Pagination** | Page-based JSON:API | Simpler UX than cursor, sufficient for 10k records |
| **API Filtering** | `filter[field]` query params | JSON:API standard |
| **API Includes** | `include` parameter | Eager load relationships, reduce requests |
| **Code Splitting** | Auto route + manual heavy components | Balance performance and complexity |
| **State Management** | Composables + Pinia stores | Constitution-compliant, clear separation |
| **Error Handling** | Global error.vue + composable wrappers | Centralized, consistent UX |

---

## Next Steps

1. ✅ Phase 0 Research complete
2. **Phase 1**: Generate data-model.md with entity schemas
3. **Phase 1**: Generate API contracts (auth.yaml, people.yaml, families.yaml, benefits.yaml, visits.yaml)
4. **Phase 1**: Generate quickstart.md with developer setup guide
5. **Phase 1**: Update agent context with new technologies (@nuxtjs/i18n, etc.)
6. **Phase 2**: Run `/speckit.tasks` to generate implementation tasks

---

**Research Status**: ✅ **COMPLETE** - All decisions documented with rationale and alternatives considered.
