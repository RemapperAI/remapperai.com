# Code styles

Naming, formatting and syntax conventions for the RemapperAI marketing site. Adapted from the RemapperAI mobile app (`../RemapperAI/docs/code_styles.md`) for Next.js.

Prettier covers mechanical formatting (`.prettierrc.json`; `yarn format` / `yarn format:check`). Naming, import groups, the `switch` ban, the `import type` ban, JSX ternary shape and similar rules are still applied manually and during review.

## Naming

| Kind                       | Convention                                | Example                                   |
| -------------------------- | ----------------------------------------- | ----------------------------------------- |
| Files                      | snake_case                                | `waitlist_form_view.tsx`, `rate_limit.ts` |
| Folders                    | snake_case                                | `components/hero_view`, `lib`             |
| Everything in code         | camelCase / PascalCase — never snake_case | `normalizedEmail`, `HeroView`             |
| Functions                  | camelCase                                 | `getMessages`, `isRateLimited`            |
| Variables                  | camelCase                                 | `storeLine`, `idPrefix`                   |
| Types                      | `T` + PascalCase                          | `TMessages`, `TLocale`, `TFormStatus`     |
| Props types                | `P` + component name                      | `PHeroView`, `PWaitlistFormView`          |
| Interfaces                 | `I` + PascalCase                          | (use when adding contracts)               |
| Factories                  | `create` + PascalCase                     | `createMock…` in tests                    |
| React pages (App Router)   | framework-reserved filenames              | `app/page.tsx`, `app/layout.tsx`          |
| React components           | PascalCase, ends with `View`              | `HeroView`, `WaitlistFormView`            |
| React providers            | PascalCase, ends with `Provider`          | `MotionProvider`                          |
| React hooks                | `use` + PascalCase                        | `useReducedMotion`                        |
| Event handlers             | `handle` + PascalCase                     | `handleSubmit`, `handleEmailChange`       |
| Constants (true constants) | SCREAMING_SNAKE_CASE                      | `WINDOW_MS`, `LOCALE_STORAGE_KEY`         |

snake_case is used **only** for file and folder names. Identifiers in code — including object keys and type fields — are camelCase.

**Exception — Next.js App Router reserved files.** Keep framework names as required: `page.tsx`, `layout.tsx`, `route.ts`, `globals.css`, `loading.tsx`, `not-found.tsx`, `middleware.ts`. Folder segments under `app/` that are not reserved may be snake_case (`api/waitlist`).

## Files and folders

- File/folder name is the snake_case form of the main exported symbol: `HeroView` → `components/hero_view/hero_view.tsx`
- Provider: `MotionProvider` → `components/motion_provider/motion_provider.tsx`
- Lib helpers: `isRateLimited` lives in `lib/rate_limit.ts`; schema in `lib/waitlist_schema.ts`
- Messages: `messages/en.ts`, `messages/index.ts` (small locale helper barrel is allowed)
- Tests sit next to the source: `rate_limit.ts` → `rate_limit.test.ts`

## Formatting

- No semicolons (except in `for` loops)
- A line must never start with `;` — if a statement would start with `(` or `[`, assign to a variable first
- Single quotes (including JSX attributes)
- 4 spaces indentation
- No space before parentheses in `constructor()` and methods: `next(value)`, not `next (value)`
- Trailing commas in multi-line objects/arrays
- One empty line at the end of the file
- Function and component parameter lists always stay on one line, including destructured props, however long
- Union types with more than two members go one member per line with a leading `|`
- Members of a single-line object type literal are separated by `; `; members of a multi-line one are separated by newlines only (no `,` or `;`)
- A ternary in ordinary (non-JSX) code stays on one line while it fits; once it wraps, `?` and `:` start their own line indented one level under the expression

## Imports

- Group with single-line comments, one blank line between groups
- **One** blank line after the last import before code
- Named imports preferred
- Keep each `import` / `export` statement on a single line, including named lists, however long
- Never use `import type`, inline `type` in import lists, or `export type { ... }` re-exports — types use a plain `import { ... }` / `export { ... }` (declaring a type alias with `export type TFoo = ...` is fine)
- Import via relative path **or** the project alias `@/` (maps to repo root). Do not invent extra path aliases

### Group order and labels

1. `'use client'` / `'use server'` directive when required (alone at top)
2. `// React`
3. `// Next`
4. Third-party by domain: `// Motion`, `// Zod`, `// Resend`, or `// Third-party`
5. Local: `// Components`, `// Lib`, `// Messages`, `// Styles`
6. `// Types` last when they are local-only

## Exports

- Named exports for components, helpers, messages, schemas
- **Default exports** only where Next.js requires them: `app/page.tsx`, `app/layout.tsx`, and similar App Router entry files
- Route handlers export named `GET` / `POST` / …
- Never use `export type { ... }` for re-exports — use plain `export { ... }` for values and `T*` / `P*` / `I*` symbols. Declaring a type alias remains `export type TFoo = ...`
- No app-wide barrel `index.ts` for components. Small helper barrels (`messages/index.ts`) are fine
- Every component exports its `P*` props type next to the component

## Spacing

- One blank line between top-level declarations (types, functions, constants)
- One blank line between **method / function** definitions
- **No** blank lines between plain data properties in config / message objects
- One blank line between logical steps inside a function
- Never 2+ blank lines as a separator

## TypeScript

- `strict: true` — no implicit `any`
- **Interfaces** (`I*`) for contracts that something implements
- **Types** (`T*`) for data shapes, unions and params
- **Props types** (`P*`) are declared in the component file, above the component
- Explicit return types on exported functions (`): TMessages {`); inferred for locals
- Prefer `unknown` with narrowing over `any`
- Type fields are camelCase
- Absent optional data uses `field?: T`, never `field: T | null`, unless emptiness is itself held state
- Generic parameters are named after what they hold (`TArgs`, `TResult`), or plain `T`

## Functions

- Top-level and exported functions use `function` declarations
- Prefix event handlers with `handle`
- Guard clauses with an early `return` over nested `if`
- Never prefix a call with the `void` operator
- **`switch` is forbidden.** Dispatch with a `Map` or object lookup table

## TSX

- One blank line between sibling JSX elements
- Text content goes on its own line between opening and closing tags
- When a JSX tag has more than one prop, put each prop on its own line
- When the false branch would be `null`, use `&&` — not a ternary with `: null`
- When both branches render JSX, use a ternary broken across lines (`?` / `:` each on their own line)
- A ternary producing a single short expression may stay on one line
- Props are destructured in the signature

## Tailwind / styles

- Prefer Tailwind utility classes in JSX for this site
- Brand tokens live as CSS variables in `app/globals.css` (`--background`, `--accent`, …)
- Do not introduce a UI component library

## Constants

- Module-level constants go right after the imports, before the props type and the functions
- Only genuinely fixed values are SCREAMING_SNAKE_CASE

## React hooks

### useCallback

Use in components that hold local state. Wrap event handlers passed to JSX and helpers listed in dependency arrays. Naming: `handle*`. Do not wrap `setState` from `useState`.

### useMemo

Wrap derived arrays or objects passed to children when they depend on props or state.

## Package manager

- **Yarn** only (`yarn install`, `yarn dev`, `yarn build`, …)
- Commit `yarn.lock`; do not commit `package-lock.json`

## Tests

- Files: `*.test.ts` / `*.test.tsx` next to the source file
- Prefer covering `lib/` helpers and API validation over presentational `*View` components
- Structure: `describe('<exported name>', () => { it('...', () => { ... }) })`
