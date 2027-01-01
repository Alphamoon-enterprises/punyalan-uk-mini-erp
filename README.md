# Punyalan UK Mini ERP — UI Design Blueprint

A mobile-first, responsive ERP experience for Punyalan UK. This branch is the clean UI starting point. The focus is the interface, interaction patterns, visual system and user experience before backend integration.

## 1. Product experience

Build an ERP that feels calm, clear and effortless to use on a phone, without losing the capability expected on tablet and desktop.

- **Mobile first:** design the smallest screen first, then enhance the layout for larger screens.
- **Minimal by default:** show only what helps the user complete the current task.
- **Bento grid layout:** organise dashboards and module landing pages into balanced, modular cards.
- **Progressive disclosure:** keep primary actions visible and move secondary or advanced controls into contextual menus and detail views.
- **One feature, one destination:** avoid duplicate pages and competing navigation paths.
- **Useful over decorative:** every card, icon, colour and animation must serve a purpose.

## 2. Visual identity

The interface uses a restrained palette built around **dark purple, white, charcoal and snow**. Purple is the brand/action colour; charcoal anchors text and navigation; white and snow create clean surfaces and breathing room.

### Core colour tokens

| Token | Colour | Intended use |
|---|---|---|
| Dark purple | `#35205F` | Brand depth, dark headers, selected navigation |
| Primary purple | `#6D4BB8` | Primary actions, links, active states |
| Soft purple | `#EEE9F8` | Subtle highlights, selected surfaces |
| White | `#FFFFFF` | Cards, sheets, form surfaces |
| Snow | `#F7F7FB` | Main light-theme canvas |
| Charcoal | `#25232B` | Main text, dark surfaces, strong contrast |
| Muted charcoal | `#696672` | Secondary text and metadata |
| Border | `#E8E6ED` | Dividers, outlines and card boundaries |

### Colour rules

- Keep most screens neutral: snow canvas, white cards and charcoal typography.
- Use purple intentionally for primary actions, active navigation and key emphasis.
- Dark purple is a supporting depth colour, not a background for every component.
- Avoid large areas of saturated colour and avoid decorative gradients.
- Use semantic success, warning, danger and information colours consistently; never rely on colour alone to communicate status.
- Maintain readable contrast for text, icons, focus rings and controls.

## 3. Layout and Bento grid

Use a flexible Bento grid to make complex information easy to scan.

- Combine different card sizes based on information priority, not decoration.
- Put the most important summary or action in the most prominent tile.
- Group related metrics and actions together.
- Keep card content short, with clear labels and one obvious next action.
- Use consistent gaps, alignment, padding and corner radii.
- On mobile, collapse the grid into a simple one-column flow or a carefully chosen two-column layout when content remains readable.
- Never shrink desktop tables until they become unusable; switch to prioritised rows or mobile cards.

## 4. Navigation and application shell

- Use a compact top bar with the page title and only essential actions.
- On mobile, use a clear five-item bottom navigation: **Home, Sales, Products, Customers, More**.
- Place secondary modules inside the **More** destination: Vendors, Inventory, Purchases, Finance, Reports, Documents, Team and Settings.
- On tablet and desktop, adapt navigation to a sidebar or expanded navigation rail where appropriate.
- Keep the active destination obvious and consistent.
- Provide a persistent, unobtrusive entry point for Keshu AI; it must not cover important controls or content.

## 5. Components and interaction

Create reusable components and use them consistently across all pages.

- **Cards:** consistent radius, spacing, border and hierarchy; use elevation sparingly.
- **Buttons:** clear primary, secondary, tertiary and destructive variants. One dominant primary action per context.
- **Forms:** visible labels, helpful hints, inline validation and clear required-field indicators.
- **Tables and lists:** readable density, clear sorting/filtering affordances and responsive mobile alternatives.
- **Status indicators:** text labels plus semantic visual treatment.
- **Dialogs and sheets:** concise content, clear close/cancel actions and confirmation for consequential actions.
- **Feedback:** show loading, success, empty and error states; preserve user input when validation fails.
- **Touch targets:** make interactive areas comfortable for touch and avoid tightly packed controls.

## 6. Typography and iconography

- Use a modern, highly readable sans-serif typeface such as **Plus Jakarta Sans** for headings and **Inter** for interface/body text.
- Establish a consistent type scale for page titles, section headings, body text, labels and metadata.
- Use tabular numerals for currency, quantities and key metrics where available.
- Use one consistent outline icon family, preferably Lucide.
- Icons must be recognisable and supportive; pair unfamiliar or important icons with text labels.
- Do not use emoji as application interface icons.

## 7. Responsive behaviour

- Design and validate at phone widths first.
- Respect safe areas and keep bottom navigation clear of device gestures.
- Use fluid spacing and flexible grid columns rather than fixed desktop widths.
- At tablet widths, use additional columns only when content remains comfortably readable.
- At desktop widths, use the available space for useful grouping and detail, not oversized empty cards.
- Prevent horizontal page overflow, clipped controls and tiny tap targets.
- Keep dialogs, menus, forms and data views usable on touch screens.

## 8. Motion and creative details

The UI should feel polished, not busy.

- Use short, subtle transitions for navigation, hover, selection and feedback.
- Use animation to explain state changes or guide attention, never as decoration that delays work.
- Add creative character through thoughtful empty states, micro-interactions and well-composed Bento layouts.
- Respect reduced-motion preferences.
- Avoid excessive shadows, glass effects, gradients, bouncing elements and ornamental dividers.

## 9. Accessibility and usability

- Maintain sufficient colour contrast in all themes.
- Support keyboard navigation and visible focus states.
- Give controls accessible names and associate form labels with their inputs.
- Use semantic headings and landmarks.
- Do not use colour or icons as the only way to communicate meaning.
- Keep text readable and interactions predictable.
- Make error messages specific and actionable.

## 10. Theme support

Support **Light, Dark and System** appearance modes.

- Light mode: snow canvas, white surfaces, charcoal text and purple accents.
- Dark mode: charcoal/deep-purple surfaces, light text and accessible purple accents.
- Keep hierarchy and meaning consistent between themes.
- Centralise all colours, spacing, typography, radii and elevation as design tokens.
- Avoid hard-coded one-off values inside individual page styles.

## 11. Suggested application structure

Organise the interface by feature and keep shared design primitives separate.

```text
src/
├── app/
│   ├── App.tsx
│   └── routes.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── bento/
│   ├── forms/
│   ├── data-display/
│   └── feedback/
├── features/
│   ├── dashboard/
│   ├── sales/
│   ├── products/
│   ├── customers/
│   ├── vendors/
│   ├── inventory/
│   ├── purchases/
│   ├── finance/
│   ├── reports/
│   ├── documents/
│   ├── team/
│   └── settings/
├── data/
│   └── mock-data.json
├── styles/
│   ├── tokens.css
│   ├── themes.css
│   ├── globals.css
│   └── utilities.css
└── main.tsx
```

This is the recommended organisation for the UI build, not a claim that these folders already exist.

## 12. UI-only development rules

- Use centralised local mock data to populate every page consistently.
- Keep demo interactions local and label them honestly as previews.
- Do not imply that authentication, database writes, AI actions, notifications or integrations are live when they are not.
- Keep business logic and backend integration out of scope until the UI direction is approved.
- Avoid duplicate pages, duplicate components and parallel versions of the same feature.
- Build shared components before creating one-off page-specific patterns.
- Check every page at phone, tablet and desktop sizes.

## 13. Definition of done

A page is ready for UI review when:

- [ ] It follows the shared colour, typography, spacing and component system.
- [ ] Its layout is mobile-first and responsive.
- [ ] Its information is arranged in a clear, purposeful hierarchy.
- [ ] Bento cards are used where they improve scanning and grouping.
- [ ] Primary and secondary actions are visually distinct.
- [ ] Loading, empty, error and success states are represented where relevant.
- [ ] Forms and controls have clear labels and accessible focus states.
- [ ] No content is clipped and no unintended horizontal overflow occurs.
- [ ] Mock data is consistent with the rest of the application.
- [ ] No demo-only feature is presented as a live integration.

---

**Design principle:** Minimal does not mean missing capability. It means presenting the right capability, at the right moment, with the least possible friction.
