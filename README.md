# vite-tailwindcss-v4-component-library-example

This is an example repo to create a Vite + Tailwind CSS v4 component library with storybook.

Directory structure:

- `packages/ui`: The UI component library
- `packages/app`: The application that uses the UI component library

## Commands

To install dependencies:

```bash
bun install
```

To build:

```bash
bun run --cwd packages/ui build
bun run --cwd packages/app build
```

To run app:

```bash
bun run --cwd packages/app dev
```

To run ui library storybook:

```bash
bun run --cwd packages/ui storybook
```
