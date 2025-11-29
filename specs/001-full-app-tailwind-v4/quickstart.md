# Quickstart Guide: GESCAL Frontend Development

**Feature**: 001-full-app-tailwind-v4
**Date**: 2025-11-24
**Audience**: Frontend developers setting up local development environment

---

## Prerequisites

- **Node.js**: v20.x LTS or higher
- **pnpm**: v9.x or higher (`npm install -g pnpm`)
- **Git**: v2.x or higher
- **Code Editor**: VS Code recommended with extensions:
  - Vue - Official (Vue Language Features)
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin (Volar)

---

## Initial Setup

### 1. Clone Repository

```bash
git clone <repository-url> gescal-frontend
cd gescal-frontend
```

### 2. Switch to Feature Branch

```bash
git fetch origin
git checkout 001-full-app-tailwind-v4
```

### 3. Install Dependencies

```bash
pnpm install
```

This will install:
- Nuxt 4.2.1
- Vue 3.5.25
- Pinia 3.0.4
- Tailwind CSS 3.4.18
- Axios 1.13.2
- @nuxtjs/i18n (to be added)
- Zod 4.1.13
- Vitest, Playwright

### 4. Configure Environment

Create `.env` file in project root:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# API Configuration
NUXT_PUBLIC_API_BASE=http://localhost:8000/api/v1
NUXT_PUBLIC_APP_NAME=GESCAL

# Development
NODE_ENV=development
```

### 5. Start Development Server

```bash
pnpm run dev
```

Application will be available at **http://localhost:3000**

---

## Project Structure Overview

```text
gescal-frontend/
├── app/                      # Nuxt application directory
│   ├── components/           # Vue components
│   │   ├── ui/              # Reusable UI components (Button, Input, etc.)
│   │   ├── layout/          # Layout components (Header, Sidebar, Footer)
│   │   ├── people/          # People-specific components
│   │   ├── families/        # Family-specific components
│   │   ├── benefits/        # Benefits-specific components
│   │   └── visits/          # Visits-specific components
│   ├── composables/         # Vue composables (reusable logic)
│   │   ├── useAuth.ts       # Authentication logic
│   │   ├── useApi.ts        # API request wrapper
│   │   ├── usePeople.ts     # People CRUD operations
│   │   └── ...
│   ├── stores/              # Pinia stores (global state)
│   │   ├── auth.ts          # Auth state
│   │   ├── ui.ts            # UI preferences
│   │   └── ...
│   ├── pages/               # File-based routing
│   │   ├── index.vue        # Landing page
│   │   ├── auth/            # Auth pages (login, register)
│   │   ├── dashboard/       # Dashboard
│   │   ├── people/          # People CRUD pages
│   │   └── ...
│   ├── layouts/             # Page layouts
│   │   ├── default.vue      # Main app layout
│   │   └── auth.vue         # Auth layout
│   ├── middleware/          # Route middleware
│   │   ├── auth.ts          # Auth guard
│   │   └── role.ts          # Role-based access
│   ├── locales/             # i18n translations
│   │   ├── pt-BR.json       # Portuguese (primary)
│   │   └── en.json          # English
│   ├── types/               # TypeScript definitions
│   │   ├── enums.ts
│   │   ├── entities.d.ts
│   │   └── api.d.ts
│   ├── utils/api/           # API utilities
│   │   ├── client.ts        # Axios configuration
│   │   └── interceptors.ts
│   ├── plugins/             # Nuxt plugins
│   ├── assets/css/          # CSS files
│   │   └── main.css         # Tailwind imports
│   └── app.vue              # Root component
├── specs/                   # Feature specifications
│   └── 001-full-app-tailwind-v4/
│       ├── spec.md
│       ├── plan.md
│       ├── research.md
│       ├── data-model.md
│       ├── contracts/
│       └── quickstart.md    # This file
├── nuxt.config.ts           # Nuxt configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── .env                     # Environment variables (gitignored)
├── .env.example             # Environment template
└── package.json             # Dependencies
```

---

## Development Workflow

### Running the Application

```bash
# Development server with HMR
pnpm run dev

# Production build
pnpm run build

# Preview production build
pnpm run preview
```

### Code Quality

```bash
# Linting
pnpm run lint

# Auto-fix linting issues
pnpm run lint:fix

# Format code with Prettier
pnpm run format

# Type checking
pnpm run typecheck
```

### Testing

```bash
# Unit tests with Vitest
pnpm run test

# E2E tests with Playwright
pnpm run test:e2e

# Test coverage
pnpm run test:coverage
```

---

## Working with Components

### Creating a New Component

```bash
# Example: Create PersonCard component
touch app/components/people/PersonCard.vue
```

```vue
<script setup lang="ts">
import type { Person } from '~/types/entities'

interface Props {
  person: Person
}

const props = defineProps<Props>()
const emit = defineEmits<{
  edit: []
  delete: []
}>()
</script>

<template>
  <Card>
    <template #header>
      <h3>{{ person.name }}</h3>
    </template>

    <div class="space-y-2">
      <p><strong>CPF:</strong> {{ person.cpf }}</p>
      <p><strong>E-mail:</strong> {{ person.email }}</p>
    </div>

    <template #footer>
      <Button @click="emit('edit')">{{ $t('common.actions.edit') }}</Button>
      <Button variant="danger" @click="emit('delete')">
        {{ $t('common.actions.delete') }}
      </Button>
    </template>
  </Card>
</template>
```

**Key Points**:
- Use `<script setup>` syntax
- Define TypeScript types for props and emits
- Use existing UI components (Button, Card, etc.)
- Use `$t()` for translations
- Follow component-first architecture principle

### Using Composables

```typescript
// app/composables/usePeople.ts
import type { Person } from '~/types/entities'

export const usePeople = () => {
  const { $api } = useNuxtApp()
  const { page, pageSize, buildPageParams } = usePagination()

  const { data, pending, error, refresh } = useAsyncData<Person[]>(
    'people',
    async () => {
      const response = await $api.get('/people', {
        params: buildPageParams()
      })
      return response.data
    },
    { watch: [page, pageSize] }
  )

  const create = async (personData: Partial<Person>) => {
    const response = await $api.post('/people', { data: personData })
    await refresh()
    return response.data
  }

  return {
    people: data,
    pending,
    error,
    refresh,
    create
  }
}
```

**Usage in Component**:

```vue
<script setup lang="ts">
const { people, pending, error, create } = usePeople()

const handleCreate = async (data) => {
  await create(data)
}
</script>

<template>
  <Loading v-if="pending" />
  <Alert v-else-if="error" type="error">{{ error }}</Alert>
  <div v-else>
    <PersonCard v-for="person in people" :key="person.id" :person="person" />
  </div>
</template>
```

---

## Internationalization (i18n)

### Adding Translations

Edit `app/locales/pt-BR.json`:

```json
{
  "people": {
    "list": {
      "title": "Pessoas Cadastradas",
      "search_placeholder": "Buscar por nome ou CPF"
    },
    "form": {
      "title_create": "Cadastrar Pessoa",
      "fields": {
        "name": "Nome Completo",
        "cpf": "CPF"
      }
    }
  }
}
```

Edit `app/locales/en.json`:

```json
{
  "people": {
    "list": {
      "title": "Registered People",
      "search_placeholder": "Search by name or CPF"
    },
    "form": {
      "title_create": "Register Person",
      "fields": {
        "name": "Full Name",
        "cpf": "Tax ID"
      }
    }
  }
}
```

### Using Translations in Components

```vue
<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <h1>{{ t('people.list.title') }}</h1>
  <Input :placeholder="t('people.list.search_placeholder')" />
</template>
```

### Switching Languages

```vue
<script setup lang="ts">
const { locale, setLocale } = useI18n()

const switchLanguage = (code: string) => {
  setLocale(code)
}
</script>

<template>
  <Select v-model="locale" @change="switchLanguage">
    <option value="pt-BR">Português (BR)</option>
    <option value="en">English</option>
  </Select>
</template>
```

---

## API Integration

### Making API Requests

The project uses Axios with interceptors for auth tokens and error handling.

```typescript
// app/composables/useApiRequest.ts
export const useApiRequest = <T = any>() => {
  const { $api } = useNuxtApp()
  const loading = ref(false)
  const error = ref<Error | null>(null)

  const execute = async (config: AxiosRequestConfig): Promise<T | null> => {
    loading.value = true
    error.value = null

    try {
      const response = await $api.request<T>(config)
      return response.data
    } catch (e) {
      error.value = e as Error
      return null
    } finally {
      loading.value = false
    }
  }

  return { execute, loading, error }
}
```

**Usage**:

```vue
<script setup lang="ts">
const { execute, loading, error } = useApiRequest()

const loadPeople = async () => {
  const data = await execute({
    method: 'GET',
    url: '/people',
    params: { page: { number: 1, size: 25 } }
  })
}
</script>
```

### Handling Authentication

```typescript
// Login
const { login } = useAuth()
await login({ email: 'user@example.com', password: 'password' })

// Check authentication status
const { isAuthenticated, user } = useAuth()

// Logout
const { logout } = useAuth()
await logout()
```

---

## Common Tasks

### Creating a New Page

1. Create file in `app/pages/` (e.g., `app/pages/people/index.vue`)
2. Define page meta (middleware, layout)
3. Use composables for data fetching
4. Build UI with existing components

```vue
<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'default'
})

const { people, pending } = usePeople()
</script>

<template>
  <div>
    <PageTitle title="People" />
    <Loading v-if="pending" />
    <PeopleList v-else :people="people" />
  </div>
</template>
```

### Adding a New Store

```typescript
// app/stores/people.ts
import { defineStore } from 'pinia'
import type { Person } from '~/types/entities'

export const usePeopleStore = defineStore('people', () => {
  const people = ref<Person[]>([])
  const loading = ref(false)

  const fetchPeople = async () => {
    loading.value = true
    const { $api } = useNuxtApp()
    const response = await $api.get('/people')
    people.value = response.data
    loading.value = false
  }

  return {
    people: readonly(people),
    loading: readonly(loading),
    fetchPeople
  }
})
```

### Form Validation with Zod

```typescript
// app/schemas/person.ts
import { z } from 'zod'

export const personSchema = z.object({
  name: z.string().min(3),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/),
  email: z.string().email().optional()
})

// In component
import { personSchema } from '~/schemas/person'

const { formData, errors, validate } = useForm({
  schema: personSchema,
  initialValues: {
    name: '',
    cpf: '',
    email: ''
  }
})
```

---

## Troubleshooting

### Port Already in Use

If port 3000 is occupied:

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or run on different port
PORT=3001 pnpm run dev
```

### TypeScript Errors

```bash
# Regenerate Nuxt types
pnpm run postinstall

# Check for type errors
pnpm run typecheck
```

### API Connection Issues

1. Verify backend is running on `http://localhost:8000`
2. Check `.env` has correct `NUXT_PUBLIC_API_BASE`
3. Check browser console for CORS errors
4. Verify JWT token in localStorage (inspect DevTools → Application → Local Storage)

### Styling Issues

```bash
# Rebuild Tailwind CSS
rm -rf .nuxt
pnpm run dev
```

---

## Resources

- [Nuxt 4 Documentation](https://nuxt.com/docs)
- [Vue 3 Documentation](https://vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [@nuxtjs/i18n Documentation](https://i18n.nuxtjs.org/)
- [Project Constitution](./.specify/memory/constitution.md)
- [Feature Specification](./spec.md)
- [Implementation Plan](./plan.md)

---

## Getting Help

- Check existing components in `app/components/ui/` for reusable UI
- Review composables in `app/composables/` for common logic patterns
- Consult `data-model.md` for entity schemas
- Review `contracts/*.yaml` for API endpoint specifications
- Ask team members or create an issue in project repository

---

**Happy Coding!** 🚀
