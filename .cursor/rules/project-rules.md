# FlyRank Frontend AI Engineering Capstone — Project Rules

**Repository:** `Frontend-Engineering-AI-Capstone-FlyRank`

These rules guide human contributors and AI assistants working in this repository. Follow them for consistency, quality, and maintainability.

---

## 1. Project Purpose

This repository is the **capstone project** for the FlyRank Frontend AI Engineering Internship. It demonstrates:

- Building modern frontend applications with **React** and **Vite**
- Applying **engineering best practices** (structure, accessibility, clean code, documentation)
- **AI-assisted development** used responsibly: faster delivery without sacrificing review, testing, or understanding

Treat every feature as portfolio-quality work: readable, accessible, and explainable in a review or demo.

---

## 2. Technology Stack

| Layer | Technologies |
|--------|----------------|
| Markup & style | HTML5, CSS3 |
| Language | JavaScript (ES6+); TypeScript only if explicitly adopted by the project |
| UI | React (functional components, hooks) |
| Tooling | Vite, Node.js (LTS), npm or compatible package manager |
| Version control | Git, GitHub |

**Expectations:**

- Prefer **Vite** conventions for dev server, build, and env variables (`import.meta.env`).
- Do not commit `node_modules/`, build output (`dist/`), or secrets (`.env`); use `.env.example` for documented placeholders.
- Keep dependencies minimal; justify new packages in PR descriptions or commit bodies when non-obvious.

---

## 3. Coding Conventions

### JavaScript (ES6+)

- Use `const` by default; `let` when reassignment is required; avoid `var`.
- Prefer **named exports** for utilities and components; default exports only when the file has a single primary export (e.g. a page component).
- Use **async/await** for asynchronous code; handle errors explicitly (try/catch or `.catch()`), never silent empty catches.
- Use **template literals**, destructuring, spread/rest, and optional chaining where they improve clarity.
- File naming: **PascalCase** for React components (`UserCard.jsx`), **camelCase** for hooks and utilities (`useAuth.js`, `formatDate.js`).

### HTML & CSS

- Use **semantic HTML5** elements (`header`, `nav`, `main`, `section`, `article`, `footer`) instead of generic `div` soup when meaning is clear.
- Prefer **CSS custom properties** for theme tokens (colors, spacing, typography).
- Organize styles: component-scoped CSS modules or co-located `.css` files; avoid global overrides unless documented in a global stylesheet.
- Mobile-first responsive design; use relative units (`rem`, `%`, `clamp`) where appropriate.

### Formatting & linting

- Match existing project ESLint/Prettier config when present; if none, use consistent 2-space indent and trailing commas where the formatter allows.
- Remove unused imports, dead code, and commented-out blocks before opening a PR.

---

## 4. File and Folder Organization

Recommended structure as the app grows (adapt names to match the repo; stay consistent once chosen):

```text
Frontend-Engineering-AI-Capstone-FlyRank/
├── public/                 # Static assets (favicon, robots.txt)
├── src/
│   ├── assets/             # Images, fonts, icons processed by Vite
│   ├── components/         # Reusable UI (group by feature or atomic design)
│   │   └── ComponentName/
│   │       ├── ComponentName.jsx
│   │       └── ComponentName.css
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Route-level views (if using a router)
│   ├── services/           # API clients, fetch wrappers
│   ├── utils/              # Pure helpers (no React imports)
│   ├── styles/             # Global styles, variables, resets
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

**Rules:**

- One primary component per file; split large files into subcomponents in the same folder.
- Colocate tests next to source (`ComponentName.test.jsx`) when tests are added.
- Do not import from deep arbitrary paths; use path aliases in `vite.config.js` if the tree deepens (e.g. `@/components`).

---

## 5. React Best Practices

- **Functional components only**; no class components unless integrating legacy code.
- **Hooks:** follow [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks); extract reusable logic into custom hooks (`use*` prefix).
- **Props:** destructure in the signature; document non-obvious props with brief JSDoc comments.
- **State:** keep state as local as possible; lift state only when siblings need to share it; avoid prop drilling beyond 2–3 levels (consider context or composition).
- **Effects:** include correct dependency arrays; avoid effects that duplicate derivable state; clean up subscriptions and timers in return functions.
- **Lists:** stable, unique `key` props (prefer IDs over array index when data can reorder).
- **Performance:** do not premature-optimize; use `useMemo` / `useCallback` / `React.memo` only when profiling or clear re-render cost exists.
- **Routing & data:** if React Router or data fetching is used, keep route definitions in one module and loading/error UI explicit for async boundaries.

---

## 6. Accessibility Guidelines

Target **WCAG 2.1 Level AA** where practical.

- Every interactive control must be **keyboard operable** with visible **focus indicators**.
- Use **semantic elements** and correct **ARIA** only when HTML alone is insufficient (e.g. `aria-label` on icon-only buttons, `aria-live` for dynamic status messages).
- Images: meaningful `alt` text; decorative images use `alt=""`.
- Form fields: associated `<label>` (via `htmlFor` / `id`) or `aria-labelledby`; group related fields with `<fieldset>` / `<legend>` when appropriate.
- Color is not the only means of conveying information; maintain sufficient **contrast** (4.5:1 for normal text).
- Respect **`prefers-reduced-motion`** for animations that are not essential.
- Test with keyboard-only navigation and at least one screen reader scenario before calling a UI feature complete.

---

## 7. Git Workflow & Conventional Commits

### Branching

- **`main`**: stable, deployable or demo-ready code.
- **Feature/fix branches**: `feature/short-description`, `fix/short-description`, `docs/short-description`.

### Commits — [Conventional Commits](https://www.conventionalcommits.org/)

Format:

```text
<type>(<optional scope>): <short description>

[optional body]

[optional footer(s)]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`

**Examples:**

```text
feat(dashboard): add ranking table with sortable columns
fix(auth): handle expired token on refresh
docs(readme): document local setup with Vite
refactor(hooks): extract useFetch into shared hook
```

- Use imperative mood in the subject line (“add” not “added”).
- Keep subject ≤ 72 characters; body explains **why** when the change is non-obvious.
- Reference issues in footer when applicable: `Closes #12`.

### Pull requests

- One logical change per PR; include summary, screenshots for UI changes, and a short test plan.
- Do not force-push to `main`; rebase or merge per team preference, but keep history readable.

---

## 8. AI Assistant Usage Guidelines

AI tools (including Cursor) are **encouraged** for scaffolding, refactoring, documentation drafts, and learning—but **you own the code**.

- **Review every suggestion:** correctness, security, accessibility, and fit with these rules.
- **No blind commits:** understand what changed; remove hallucinated APIs or unused dependencies.
- **Scope control:** ask for minimal diffs; reject changes that touch unrelated files.
- **Secrets:** never paste API keys, tokens, or `.env` contents into chats; use placeholders and local env files.
- **Attribution & learning:** use AI to explain unfamiliar code; document non-obvious decisions in README or inline comments sparingly.
- **Consistency:** instruct the assistant to follow this file and existing patterns in the repo.
- **Testing:** verify AI-generated UI in the browser and with keyboard/screen reader checks when UI is affected.

---

## 9. Documentation Standards

### README

Keep the root `README.md` current with:

- Project overview and goals (FlyRank capstone context)
- Prerequisites (Node version, package manager)
- Install, dev, build, and preview commands
- Environment variables (reference `.env.example`)
- Folder structure summary and how to contribute

### Code documentation

- **Self-documenting names** over heavy comment blocks.
- **JSDoc** for exported utilities and non-obvious public component props.
- **CHANGELOG** or release notes optional for capstone; use Conventional Commits history as the source of truth.

### Comments

- Explain **why**, not **what** the code already shows.
- TODOs must include context or an issue link; avoid stale TODOs in merged code.

---

## 10. Clean Code Principles

- **Single responsibility:** functions and components do one thing well.
- **DRY with judgment:** duplicate twice before abstracting; prefer clarity over clever indirection.
- **Small functions and components:** extract when a block exceeds ~30–40 lines or mixes concerns.
- **Pure utilities:** side effects live in hooks, services, or event handlers—not in formatters or mappers.
- **Explicit over implicit:** avoid magic numbers; use named constants; prefer early returns for guard clauses.
- **Error handling:** user-facing errors get clear messages; log or report technical detail appropriately without leaking secrets.
- **Dependencies:** inject or pass dependencies where testing requires; avoid hidden global singletons unless established by the project.
- **Delete dead code** rather than commenting it out for “later.”

---

## Quick Reference for AI Assistants

When implementing or modifying code in this repository:

1. Stack: **React + Vite + ES6+**, semantic HTML, accessible CSS.
2. Match **folder layout** and **naming** in Section 4.
3. Apply **React** and **a11y** sections for all UI work.
4. Propose **Conventional Commits** messages for user-requested commits.
5. Minimize diff scope; no unrelated refactors; no secrets in repo or chat.
6. Update **README** when setup, scripts, or env vars change.
# Additional Rules Learned from FE-03

## 1. Keep form logic separate from UI
Business logic and state management should be implemented inside reusable custom hooks instead of React components.

## 2. Store validation in utility functions
Validation logic must live in dedicated utility files (for example, `src/utils/validateSettings.js`) rather than being embedded inside UI components.

## 3. Build accessible forms by default
Every form field must include:
- A connected `<label>`
- Keyboard accessibility
- Appropriate ARIA attributes (`aria-invalid`, `aria-describedby`, `role="alert"`, etc.)
- Clear validation messages

## 4. Prefer controlled components
All form inputs should be controlled using React state.

## 5. Keep components focused
Each component should have a single responsibility and avoid mixing presentation, validation, and business logic.