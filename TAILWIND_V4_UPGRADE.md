# Tailwind CSS v4 Upgrade Plan

## Current Status

**Current Version**: Tailwind CSS v3.4.18
**Target Version**: Tailwind CSS v4.x
**Date**: November 24, 2025

## Why We're Using v3 for Now

After extensive testing, we encountered several blocking issues with Tailwind v4 integration in Nuxt 4:

1. **@tailwindcss/vite Plugin Incompatibility**:
   - Vite 7.2.4 support is incomplete (@tailwindcss/vite expects ^5.2.0 || ^6)
   - `Cannot convert undefined or null to object` errors in build process

2. **@nuxtjs/tailwindcss Module Issues**:
   - v6.14.0 requires @tailwindcss/postcss for v4 support
   - PostCSS configuration conflicts with new v4 architecture
   - GitHub issues #820 and #919 indicate ongoing work for v4 support

3. **nuxt-tailwindcss4 Experimental Module**:
   - Marked as "temporary to experiment things"
   - Same underlying @tailwindcss/vite compatibility issues
   - Not recommended for production

## Ecosystem Readiness Assessment

- **Tailwind CSS v4**: ✅ Released and stable (v4.1.17)
- **@tailwindcss/vite**: ⚠️ Partially ready (Vite 7 support incomplete)
- **@nuxtjs/tailwindcss**: 🚧 In progress (issues #820, #919)
- **Nuxt 4**: ✅ Stable (v4.2.1)
- **Vue 3**: ✅ Fully compatible (v3.5.25)

**Verdict**: The v4 integration tooling is not yet stable for Nuxt 4 + Vite 7 combinations.

## v4 Upgrade Path (Future)

When the ecosystem stabilizes (estimated Q1-Q2 2026), follow these steps:

### 1. Prerequisites Check
```bash
# Check for updated packages
pnpm outdated @nuxtjs/tailwindcss @tailwindcss/vite tailwindcss

# Monitor GitHub issues
# - https://github.com/nuxt-modules/tailwindcss/issues/820
# - https://github.com/nuxt-modules/tailwindcss/issues/919
```

### 2. Installation
```bash
cd /Users/admin.ikaro.laborda/Personal/gescal-frontend

# Remove v3 packages
pnpm remove tailwindcss postcss autoprefixer

# Install v4 packages
pnpm add -D tailwindcss@next @tailwindcss/vite@next
# OR use official module if it supports v4 by then
pnpm add -D @nuxtjs/tailwindcss@latest
```

### 3. Configuration Changes

**nuxt.config.ts** (if using @tailwindcss/vite directly):
```typescript
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },
})
```

**OR** (if @nuxtjs/tailwindcss supports v4):
```typescript
export default defineNuxtConfig({
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
  ],
})
```

### 4. CSS File Migration

**app/assets/css/main.css**:
```css
/* Replace v3 directives */
- @tailwind base;
- @tailwind components;
- @tailwind utilities;

/* With v4 import */
+ @import "tailwindcss";

/* Theme customization (v4 way) */
@theme {
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;
  --color-primary-950: #172554;
}

/* Keep existing @layer base and utilities as-is */
@layer base {
  body {
    @apply bg-gray-50 text-gray-900 antialiased;
  }
}

/* Update component classes - remove @layer components wrapper */
/* v4 doesn't require @layer for custom classes */
.btn {
  @apply px-4 py-2 rounded-lg font-medium transition-colors;
}

.btn-primary {
  @apply px-4 py-2 rounded-lg font-medium transition-colors bg-primary-600 text-white hover:bg-primary-700;
}

.btn-secondary {
  @apply px-4 py-2 rounded-lg font-medium transition-colors bg-gray-200 text-gray-800 hover:bg-gray-300;
}

@layer utilities {
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}
```

### 5. Remove PostCSS Config

```bash
# v4 doesn't need postcss.config.js
rm postcss.config.js
```

### 6. Remove tailwind.config.ts

v4 uses CSS-first configuration via `@theme` directive. Only keep `tailwind.config.ts` if you need:
- Plugin configuration
- Content path overrides
- Complex JavaScript-based theme logic

### 7. Testing Checklist

- [ ] Build completes without errors: `pnpm run build`
- [ ] Dev server runs correctly: `pnpm run dev`
- [ ] Landing page renders with correct styles
- [ ] Custom `.btn-*` classes work
- [ ] `primary-*` colors work in all components
- [ ] Responsive breakpoints work (sm, md, lg, xl, 2xl)
- [ ] Dark mode works if implemented
- [ ] Hover states work correctly
- [ ] Production build size is acceptable

### 8. Performance Verification

Expected improvements with v4:
- **Build speed**: 5x faster full builds, 100x faster incremental
- **Bundle size**: Smaller CSS output due to Oxide engine
- **HMR**: Faster hot module replacement in dev mode

Benchmark before and after:
```bash
# Measure build time
time pnpm run build

# Check bundle sizes
ls -lh .output/public/_nuxt/*.css
```

## Key v4 Differences to Remember

### Configuration
| Aspect | v3 | v4 |
|--------|----|----|
| Config file | Required `tailwind.config.js` | Optional, prefer `@theme` in CSS |
| CSS directives | `@tailwind base/components/utilities` | `@import "tailwindcss"` |
| Theme extension | JavaScript `theme.extend` | CSS `@theme` variables |
| PostCSS | Required | Optional (not with @tailwindcss/vite) |
| Engine | Node.js | Rust-based Oxide |

### Deprecated Utilities (Use Replacements)
| Deprecated (v3) | Replacement (v4) |
|----------------|------------------|
| `bg-opacity-*` | `bg-black/*` |
| `text-opacity-*` | `text-black/*` |
| `flex-shrink-*` | `shrink-*` |
| `flex-grow-*` | `grow-*` |
| `overflow-ellipsis` | `text-ellipsis` |

Opacity values remain numeric in v4.

## References

- [Tailwind CSS v4 Beta Docs](https://tailwindcss.com/docs/v4-beta)
- [Nuxt Tailwind Module Issue #820](https://github.com/nuxt-modules/tailwindcss/issues/820)
- [@tailwindcss/vite Plugin](https://github.com/tailwindlabs/tailwindcss/tree/next/packages/%40tailwindcss/vite)
- [Felix Astner's Integration Guide](https://felixastner.com/articles/integrating-tailwind-css-v4-with-vue-and-nuxt-and-differences-from-v3)

## Decision Log

- **2025-11-24**: Attempted v4 upgrade, encountered Vite 7 incompatibilities
- **2025-11-24**: Decision to use v3.4.18 for stability, document upgrade path
- **2025-11-24**: Created this upgrade guide for future reference

---

**Status**: Deferred until ecosystem stabilization
**Review Date**: Q2 2026 or when @nuxtjs/tailwindcss issues #820, #919 are resolved
