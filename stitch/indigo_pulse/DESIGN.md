# Design System Specification: Editorial Vitality

## 1. Overview & Creative North Star
### The Creative North Star: "The Living Archive"
This design system rejects the static, boxy nature of traditional social platforms in favor of a "Living Archive"—a space that feels high-end, editorial, and deeply intentional. We are moving away from "app-like" interfaces toward a digital experience that feels like a premium interactive magazine.

**The Editorial Shift:**
To break the "template" look, we utilize **Intentional Asymmetry**. Do not feel obligated to center everything. Large `display-lg` headlines should often bleed toward the left margin, while action components might sit offset to the right. We use **Overlapping Elements**—such as a glassmorphic card partially obscuring a background gradient—to create a sense of physical depth and "vibrant social space" rather than a sterile grid.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, nocturnal foundation (`surface: #060e20`) to allow our vibrant accents to "glow" like neon light through fog.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts.
*   **Method:** Use `surface-container-low` for secondary content areas sitting on a `surface` background.
*   **Result:** A seamless, sophisticated transition that feels expensive and custom.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Each "inner" container should use a progressively higher tier to signify importance:
1.  **Base:** `surface` (#060e20)
2.  **Sectioning:** `surface-container-low` (#091328)
3.  **Standard Cards:** `surface-container` (#0f1930)
4.  **Highlighted Content:** `surface-container-high` (#141f38)

### The "Glass & Gradient" Rule
To achieve the "Social Action" energy, we move beyond flat colors:
*   **Glassmorphism:** For floating action buttons or modal overlays, use `surface-variant` at 60% opacity with a `backdrop-filter: blur(20px)`. This allows the deep indigo background to bleed through, maintaining tonal harmony.
*   **Signature Textures:** Main CTAs must use a linear gradient from `primary` (#a7a5ff) to `primary-dim` (#645efb) at a 135-degree angle. This provides a "soul" to the action that a flat hex code cannot replicate.

---

## 3. Typography
We pair two distinct sans-serifs to balance authority with modern social energy.

*   **Display & Headlines (Plus Jakarta Sans):** Used for "Editorial Moments." Large scales (`display-lg` at 3.5rem) should be set with tight letter-spacing (-0.02em) to feel punchy and authoritative.
*   **Body & UI (Inter):** Used for high-readability tasks. The `body-md` (0.875rem) is the workhorse for community discussions and descriptions.
*   **Brand Identity through Type:** By using `headline-lg` for social action titles, we elevate the user’s cause to a headline-worthy event.

---

## 4. Elevation & Depth
Depth in this system is achieved through **Tonal Layering**, not structural shadows.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section to create a soft, natural lift. The eye perceives the color difference as a change in depth.
*   **Ambient Shadows:** For high-level floating elements (e.g., a "New Post" button), use a diffused shadow: `0px 24px 48px rgba(0, 0, 0, 0.4)`. The shadow must be low-opacity and tinted by the `on-surface` color to avoid a "dirty" look.
*   **The Ghost Border:** If accessibility requires a stroke, use `outline-variant` at **15% opacity**. This creates a "hint" of a container without breaking the editorial flow.

---

## 5. Components

### Buttons & Chips
*   **Primary Action:** Gradient fill (`primary` to `primary-dim`). Corner radius: `full` (9999px) for high-energy contrast against 16px cards.
*   **Secondary Action:** `surface-container-highest` background with `on-surface` text. No border.
*   **Action Chips:** Use `secondary` (#af88ff) with `on-secondary` text for "Active" states. These should feel like glowing beacons within the feed.

### Input Fields
*   **Style:** `surface-container-lowest` background. 
*   **Interaction:** On focus, the background shifts to `surface-bright` and a subtle 2px glow of `primary` appears—not as a border, but as a soft outer shadow.

### Cards & Lists
*   **Forbid Dividers:** Never use a horizontal line to separate list items. Use `spacing-6` (1.5rem) of vertical white space or alternating backgrounds (`surface` to `surface-container-low`).
*   **Glass Cards:** For featured community actions, use a `surface-variant` glass effect with a `lg` (2rem) corner radius.

### Signature Component: The "Action Pulse"
*   **Purpose:** Verification and Progress.
*   **Visuals:** Use `tertiary` (#61c2ff) for progress bars. For "verified" status, use a high-contrast `secondary` badge with a subtle pulse animation.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins. If the left margin is `spacing-8`, consider making the right margin of a nested card `spacing-10`.
*   **Do** lean into the `surface-container` tiers. If a screen feels "flat," you haven't used enough tonal shifts.
*   **Do** use `plusJakartaSans` for any text larger than 24px to maintain the editorial feel.

### Don’t:
*   **Don't** use `#000000` for shadows. Always use a transparent version of your deep indigo palette.
*   **Don't** use 1px dividers. If you need separation, use space (`spacing-4` or `spacing-8`).
*   **Don't** use sharp corners. Everything must feel approachable and community-focused (Minimum `DEFAULT`: 1rem / 16px).