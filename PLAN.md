# Architecture Plan: React Material Headless UI

## Goal
Build a high-quality React UI library that implements **Material Design 3** (Material You) using **Headless UI** for accessibility and logic, and **Tailwind CSS** for styling.

## Core Principles
1.  **Headless Primitives**: Use `@headlessui/react`.
2.  **Material Design 3 Styling**: Default to MD3 specs but it can change to other design system if user doesn't want to use material design at all.
3.  **Modern Tailwind Workflow**: Tailwind v4 + CSS Variables.
4.  **All UI config should be in theme folder** For example, if user want to use bootstrap as design system, they should be able to do it by changing the config in theme folder. They can also create their own design system by creating a new folder in theme folder or modify the existing one.

## 🎨 Token Architecture (New)

To ensure consistency and configurability, we will implement a 3-layer token system.

### 1. The Layers

#### Layer 1: Reference Tokens (Palettes)
Raw values. Users rarely touch these unless changing the entire color palette.
*   `--md-ref-palette-primary-40`: `#6750A4`
*   `--md-ref-palette-neutral-10`: `#1D1B20`

#### Layer 2: System Tokens (Base)
Semantic roles. These map to Reference tokens. **This is where theming happens.**
*   `--md-sys-color-primary`: `var(--md-ref-palette-primary-40)`
*   `--md-sys-color-surface`: `var(--md-ref-palette-neutral-98)`
*   `--md-sys-shape-corner-medium`: `12px`

#### Layer 3: Component Tokens
Specific to components. These map to System tokens.
*   `--md-comp-button-filled-container-color`: `var(--md-sys-color-primary)`
*   `--md-comp-button-label-text-font`: `var(--md-sys-typescale-label-large)`

### 2. Implementation Strategy

We will define tokens in **TypeScript** to ensure type safety and structure, then use a build script to generate the `index.css` file.

**Directory Structure:**
```
src/
  tokens/
    ref/        # Reference palettes
    sys/        # System tokens (color, typography, elevation, shape)
    comp/       # Component tokens (button.ts, etc.)
    index.ts    # Aggregator
scripts/
  generate-tokens.ts  # Script to compile TS tokens -> CSS Variables
```

### 3. Configurability
Since the output is standard CSS Variables:
1.  **Global Theming**: Users can override `--md-sys-color-primary` in their CSS to change the app's theme.
2.  **Component Overrides**: Users can override `--md-comp-button-filled-container-color` to change just the button.

---

## Component Roadmap

### Phase 1: Foundation (Current)
-   [x] Project Setup
-   [x] Basic Button & Ripple
-   [ ] **Token System Implementation** (Next Priority)
    -   [ ] Create Token TS definitions.
    -   [ ] Write CSS Generator script.
    -   [ ] Refactor `index.css` to use generated tokens.
-   [ ] **Refactor Button**: Update Button to use new `--md-comp-button-*` variables.

### Phase 2: Form Elements
-   [ ] TextField
-   [ ] Checkbox
-   [ ] Switch
-   [ ] RadioGroup

### Phase 3: Surfaces & Navigation
-   [ ] Card
-   [ ] Dialog
-   [ ] Menu
