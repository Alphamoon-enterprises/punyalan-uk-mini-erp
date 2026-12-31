# Punyalan UK Mini ERP

A mobile-first business operations platform for **Punyalan Ltd (UK)**. The system brings day-to-day sales, purchasing, stock, customer relationships, fulfilment, payments and operational finance into one controlled workspace.

> **Product direction:** a practical operations system that supports the business team and customers without attempting to replace the company's existing accounting software.

---

## 1. Product vision

Build a secure, responsive Progressive Web App (PWA) that gives each person the right tools and information for their role.

### Primary goals
- Manage B2B, B2C and agent-assisted sales workflows.
- Coordinate purchase orders, incoming stock, sales orders and fulfilment.
- Maintain a reliable product catalogue, stock position and price history.
- Manage customers, suppliers, crew, agents and customer ownership.
- Record payments, receipts, expenses, commissions and cash movements.
- Give administrators clear approval controls, audit history and operational visibility.
- Make common tasks fast and usable on mobile devices.

### Product principles
1. **Operations first:** prioritise clear workflows and accurate business records over decorative dashboards.
2. **One source of truth:** important records should be created once and reused across related workflows.
3. **Human approval for consequential changes:** extracted or AI-suggested information must be reviewed before it changes business records.
4. **Role-aware by default:** users only see and perform actions permitted by their role and assigned access.
5. **Traceable decisions:** preserve status changes, approvals, price changes, allocations and financial adjustments in an audit trail.
6. **Progressive complexity:** keep everyday screens simple; reveal advanced controls when the role or task requires them.
7. **PWA-only distribution:** deliver a reliable mobile-first web experience; do not create a separate native Android or iOS application.

---

## 2. Design principles

### Visual direction
A calm, contemporary business interface: clean, approachable and professional. Use generous whitespace, clear hierarchy, restrained colour and consistent components. The product should feel welcoming to customers and efficient for the internal team.

### Interface principles
- **Mobile-first and responsive:** optimise for phones, then scale gracefully to tablets and desktop.
- **Clarity over density:** show the most useful information first; avoid crowded tables and oversized dashboards.
- **Consistent components:** use shared patterns for navigation, forms, tables, status indicators, dialogs and document previews.
- **Predictable interactions:** use clear labels, visible feedback, sensible defaults and confirmation for consequential actions.
- **Accessible contrast:** text, controls, focus states and status colours must remain legible in both themes.
- **Meaningful status design:** status labels should always include text; colour must never be the only signal.
- **Useful empty states:** explain what is missing and provide a clear next action.
- **Responsive data views:** use compact cards or prioritised columns on narrow screens rather than forcing desktop tables onto phones.
- **Low-friction entry:** minimise repeated typing, support search and selection, and preserve entered data when validation fails.

### Colour system

Use the following palette as the initial design-token baseline. Keep colour values centralised so they can be tuned consistently.

| Token | Light theme | Dark theme | Purpose |
|---|---|---|---|
| Background | `#F8F7FC` | `#11111B` | Main application canvas |
| Surface | `#FFFFFF` | `#1B1A29` | Cards, panels and dialogs |
| Primary | `#8B7CF6` | `#A99AFF` | Primary actions and key emphasis |
| Accent pink | `#E9A4CE` | `#F0A9D1` | Secondary highlights |
| Accent blue | `#A8BDF5` | `#829BEA` | Informational highlights |
| Accent mint | `#9ADCCB` | `#79CDB7` | Positive highlights |
| Main text | `#29243D` | `#F5F2FC` | Primary content |
| Muted text | `#716D82` | `#B6B1C7` | Supporting content |

**Colour usage rules**
- Primary violet is the main action colour; do not use every accent colour at equal intensity.
- Pink, blue and mint are supporting accents, not substitutes for semantic status colours.
- Define separate semantic tokens for success, warning, danger and information, and verify their contrast in both themes.
- Use subtle borders and elevation to separate surfaces; avoid excessive shadows and gradients.
- Never communicate order, payment or stock status by colour alone.

### Typography
- **Display and headings:** Plus Jakarta Sans.
- **Body and interface text:** Inter.
- Use the shared typography tokens in `src/styles.css`; avoid one-off font declarations.
- Use a clear type scale with distinct page titles, section headings, body text, labels and supporting metadata.
- Keep body text comfortably readable on mobile.
- Use tabular numerals for monetary values, quantities, identifiers and dates where supported.
- Use consistent UK formatting: dates as **DD/MM/YYYY**, currency displayed in **GBP (£)** by default.

### Iconography
- **Icon library:** Lucide React (`lucide-react`).
- Render application icons through the shared `AppIcon` component at `src/components/ui/AppIcon.tsx`.
- Standard stroke width is **1.5px** with outline-only rendering.
- Use the shared size scale: 14px, 16px, 20px, 24px and 28px.
- Use semantic names and accessible labels for icon-only controls; decorative icons should be hidden from assistive technology.
- Do not mix icon families or use emoji as interface icons.

### Themes
- Support **Light**, **Dark** and **System** appearance preferences.
- Dark theme should use deep, muted surfaces rather than simply inverting the light theme.
- Keep component behaviour, hierarchy and semantic meaning consistent across themes.
- Persist the user's selected appearance preference.

---

## 3. Users, roles and access

The platform supports several user groups:
- **Platform Super Admin:** platform-level oversight and configuration.
- **Business Admin:** manages Punyalan's people, permissions, settings, approvals and operational records.
- **Crew / Staff:** performs assigned sales, customer, purchasing, stock and fulfilment tasks.
- **Commission Agents:** work with their permitted customers and orders and view their own commission information.
- **B2B Customers:** manage their own permitted business profile and interact with their orders.
- **B2C Customers:** place and track their own orders through the customer-facing experience.

### Access-control requirements
- Apply role-based permissions and, where needed, record-level ownership restrictions.
- Agents must not see other agents' customers or commissions.
- Customers must not see internal costs, margins, staff notes or commission data.
- Crew access to customer and transaction records must follow assignment and permission rules.
- Business administrators can manage roles, departments, designations, permissions and customer ownership.
- Keep an audit trail for permission changes and sensitive actions.
- Enforce permissions in the backend as well as hiding unavailable UI actions.

### Sign-in and user profile
- Google sign-in.
- Profile fields: name, avatar, email, date of birth, gender and primary contact details, as applicable.
- User preferences: Light / Dark / System theme and security options such as PIN or screen lock where supported by the chosen platform.
- Crew invitation flow: administrator enters the person's details, creates an invitation and shares a short invite link through WhatsApp.

---

## 4. Core business modules

### 4.1 Dashboard
Role-aware operational overview, with relevant summaries such as:
- Orders awaiting review or fulfilment.
- Current stock and incoming shipments.
- Outstanding customer balances and recent payments.
- Purchase and sales activity.
- Expenses and cash movements.
- Agent and commission summaries for authorised users.

Dashboards must respect permissions and must not expose restricted financial information.

### 4.2 Customer relationship management (CRM)
- Searchable customer directory with filters for B2B, B2C, agent, ownership and credit terms.
- Customer profiles with contact details, addresses, order history, payment history and notes.
- Customer ownership and assignment controls.
- Duplicate detection before creating a new customer.
- Crew can update customer details only within their permissions.
- B2B customers can manage their own permitted profile information.
- Credit limits and credit periods require administrator approval.

### 4.3 Product catalogue and pricing
- Product catalogue organised by categories, products, variants and pack sizes.
- Support units such as pieces, boxes, cartons, packs, kilograms, grams, litres and configurable units.
- Preserve source units and use explicit conversion rules.
- Track product costs, selling prices, stock quantities and expiry details where relevant.
- Support standard B2B and B2C prices plus customer-specific negotiated rates.
- Keep versioned price history; orders retain the price snapshot used when they were created or approved.
- Flag possible duplicate products and spelling variations for administrator review. Never merge automatically.

### 4.4 Purchasing and incoming stock
- Create and manage purchase orders and supplier records.
- Track incoming shipments through configurable stages, including **In Transit** and **Received at Godown**.
- Only physically verified received quantities count as available stock.
- Capture supplier documents and shipment details.
- Allow authorised staff to record quantities, costs and additional landing charges such as freight or customs.
- Review imported document data before committing it to business records.

### 4.5 Sales orders
Support three order channels:
- B2B customer orders.
- B2C customer orders.
- Agent-assisted orders.

Workflow requirements:
- Customers or authorised users can create orders.
- Trusted accounts may be configured for automatic confirmation; other orders require staff review.
- Review screens should surface relevant customer history, outstanding balance, stock, incoming shipments, product performance and applicable prices.
- Administrators can approve, modify, partially approve or reject orders.
- Order status history must be retained.
- Statuses should be configurable, while protected system states remain controlled by the application.

### 4.6 Inventory allocation and fulfilment
- Allow orders to be created even when combined demand exceeds current stock.
- Do not reserve stock at initial order creation.
- Allocate stock during the approval/review process.
- Reserve allocated quantities after approval.
- Deduct stock when goods are dispatched.
- Release reservations when an order is cancelled.
- Log allocation overrides and manual stock adjustments.
- Support partial fulfilment and backorders, subject to administrator decisions.
- Support own-driver/vehicle delivery and third-party courier delivery with tracking or reference details.

### 4.7 Payments, receipts and customer balances
- Record advances, partial payments and final balances.
- Allocate payments across invoices or orders.
- Support unallocated customer credits and authorised adjustments.
- Maintain customer and supplier ledgers and ageing information.
- Record payment mode, reference and receipt details.
- Generate branded, shareable payment receipts.
- A receipt is a record of payment received; it is not, by itself, proof of bank settlement.
- Support multiple payment accounts such as bank, cash and card.

### 4.8 Expenses and cashbook
- Record cash-in and cash-out transactions.
- Capture expense category, amount, date, payment method, description and supporting receipt.
- Support staff expense claims with review, approval, rejection or clarification.
- Approved expenses flow into the cashbook.
- Support recurring expenses and reminders.
- Provide exports and reconciliation support.
- This module is an operational record, not a replacement for formal accounting software.

### 4.9 Staff and commission records
- Maintain staff payment records such as salary, hourly wages, commissions, bonuses, advances, deductions and payment history.
- Statutory payroll processing is outside the initial scope.
- Support agent-specific commission agreements.
- Commission models may include markup on top of an agreed base price or a share of realised sales revenue.
- Preserve historical commission agreements and calculate commissions using the applicable agreement.
- Keep commission information hidden from customers.

---

## 5. Documents and sharing

Support business documents such as:
- Purchase Orders (PO)
- Sales Orders (SO)
- Invoices (optional, depending on the existing accounting workflow)
- Packing Lists
- Shipping records
- Payment Receipts

### Document requirements
- Punyalan branding and logo.
- Sequential document numbers, for example `PO-2027-0001`, `SO-2027-0001`, `INV-2027-0001` and `REC-2027-0001`.
- PDF generation and mobile-friendly previews.
- WhatsApp shareable summaries and secure, view-only public links where appropriate.
- Document numbering must be generated safely to avoid duplicates.
- Preserve the source transaction and document history.

---

## 6. Document-assisted data entry

The platform should be designed to support uploads such as supplier invoices, shipping bills, packing lists, payment screenshots and product documents.

Expected workflow:
1. User uploads a supported file or image.
2. The system extracts candidate information.
3. The system presents extracted fields and any uncertainty.
4. An authorised user reviews and corrects the information.
5. The user confirms the proposed action.
6. Only then are approved details committed to business records.

**Important:** extraction or AI assistance must never silently create or modify financial, stock, customer or order records. Keep the original attachment linked to the resulting record where appropriate, with suitable access controls.

---

## 7. Assistant and business rules

### Assistant experience
- Provide a shared Punyalan business assistant and private individual assistant conversations.
- Keep private conversations private; business administrators must not be able to browse personal conversations.
- Separate approved shared business knowledge from private chat history.
- The assistant must obey the same role and record permissions as the user.
- Business actions initiated by an assistant must be confirmed where consequential and recorded in the audit trail.
- Start with dependable, deterministic help for queries such as stock status and order lookup; expand AI-assisted workflows carefully.

### Rules centre
- Allow authorised users to create, edit, enable, disable and delete business rules.
- Support business-level and user-level rules.
- Natural-language requests may propose a rule, but the user must confirm before it is applied.
- Record who changed a rule and when.

---

## 8. Notifications

- In-app notifications for relevant operational events.
- PWA push notifications where the browser and device support them and the user has granted permission.
- Role- and ownership-aware notification visibility.
- Notification preferences should be configurable.
- Avoid exposing sensitive customer or financial information in lock-screen notification text.

---

## 9. Financial, regional and data conventions

- **Default reporting currency:** GBP (£).
- Support transactions in other currencies while preserving the original amount, currency and applied exchange rate.
- Use UK date display: **DD/MM/YYYY**.
- Support UK addresses and postcodes.
- Keep records VAT-ready, but do not assume a VAT rate or tax treatment without an approved business configuration.
- Preserve transaction history and price snapshots.
- Provide exports for reconciliation and use with existing accounting software.

---

## 10. Security, privacy and auditability

- Authenticate users securely and enforce authorisation server-side.
- Apply least-privilege access.
- Validate all user input and uploaded files.
- Protect private customer, staff and financial information.
- Use secure storage and access-controlled document links.
- Log sensitive actions, approvals, status changes, financial adjustments and stock movements.
- Keep a clear distinction between draft, pending approval and committed records.
- Provide appropriate backup, recovery and retention strategies as the implementation is finalised.

---

## 11. Technical direction

The implementation stack is to be confirmed before development is locked in. The product direction is:
- Responsive **Progressive Web App (PWA)** as the first delivery target.
- Backend-enforced authentication, permissions and business rules.
- Reliable relational or otherwise transaction-safe data modelling for orders, stock, payments and audit history.
- File storage for uploaded documents and generated PDFs.
- Modular architecture so purchasing, sales, inventory, CRM and finance workflows can evolve independently.
- PWA is the sole planned distribution target; no native Android or iOS companion is in scope.

Do not treat a technology preference as final until the architecture, security, cost and operational requirements have been reviewed.

---

## 12. Delivery approach

A suggested phased implementation sequence:

### Phase 1 — Foundation
- Confirm architecture and environments.
- Authentication, user profiles, roles and permissions.
- Core design system, navigation and responsive application shell.
- Audit logging and foundational data model.

### Phase 2 — Catalogue and CRM
- Product catalogue, variants, units and pricing.
- Customer and supplier records.
- Duplicate detection and ownership controls.

### Phase 3 — Purchasing, stock and sales
- Purchase orders and incoming stock.
- Sales orders for B2B, B2C and agents.
- Approval, allocation, reservation and dispatch workflows.

### Phase 4 — Payments and operational finance
- Payments, receipts and balances.
- Expenses, cashbook and ledgers.
- Staff and agent commission records.

### Phase 5 — Documents and notifications
- PDF documents and sharing.
- Document-assisted data entry with human approval.
- In-app and supported PWA push notifications.

### Phase 6 — Assistant and optimisation
- Permission-aware assistant experiences.
- Business rules centre.
- Reporting, exports, usability improvements and performance hardening.

Phases are a planning guide, not a claim that these features are already implemented.

---

## 13. Definition of done

A feature is not complete merely because its screen exists. It should:
- Work on supported mobile and desktop layouts.
- Enforce role and record permissions at the backend.
- Validate input and handle errors without losing user work.
- Provide clear loading, empty, success and failure states.
- Preserve relevant history and audit events.
- Respect Light, Dark and System themes.
- Be tested against normal, edge and unauthorised-use cases.
- Include accessible labels, keyboard/focus behaviour and sufficient contrast.

---

## Project status

This README describes the **product blueprint and intended direction**. It is not a declaration that every listed feature has been implemented. Final architecture, detailed workflows, integrations, regulatory configuration and release priorities should be confirmed as the project progresses.


---

## 14. Naming conventions and coding standards

These conventions are the project's baseline for consistent, readable and maintainable code. They are intentionally stack-agnostic until the final framework and tooling are confirmed. Apply the equivalent convention consistently if the selected language or framework has an established standard.

### 14.1 Naming conventions

| Area | Convention | Example |
|---|---|---|
| Folders and general file names | `kebab-case` | `sales-orders/`, `order-summary.ts` |
| UI components | `PascalCase` | `OrderSummary`, `CustomerProfile` |
| Component files | Match the component name where practical | `OrderSummary.tsx` |
| Variables and functions | `camelCase` | `customerBalance`, `calculateCommission()` |
| Boolean variables | Use clear prefixes such as `is`, `has`, `can`, `should` | `isApproved`, `canEditOrder` |
| Constants | `UPPER_SNAKE_CASE` for true module-wide constants | `DEFAULT_CURRENCY` |
| Types, interfaces, classes and enums | `PascalCase` | `SalesOrder`, `PaymentStatus` |
| Custom hooks (when supported) | `use` + `camelCase` | `useCustomerOrders` |
| Database tables and columns | `snake_case` | `sales_orders`, `created_at` |
| API resource paths | Lowercase, plural, kebab-case | `/api/v1/sales-orders` |
| Environment variables | `UPPER_SNAKE_CASE` | `DATABASE_URL` |
| CSS design tokens | Consistent semantic names | `--color-primary`, `--surface-card` |
| Tests | Name after the unit or feature being tested | `order-summary.test.ts` |

**Additional naming rules**
- Use business language consistently: prefer `salesOrder`, `purchaseOrder`, `customer`, `supplier`, `stockMovement` and `payment` over vague names such as `data1`, `itemObj` or `processThing`.
- Avoid unexplained abbreviations. Use established domain abbreviations such as PO, SO, SKU and GBP only where their meaning is clear.
- Use singular names for one entity and plural names for collections.
- Name functions after the action they perform: `approveSalesOrder()`, `allocateStock()`, `recordPayment()`.
- Use explicit status names and avoid ambiguous booleans where a state or enum is more appropriate.
- Never use display labels as internal identifiers. Keep stable IDs separate from editable names and labels.
- Do not put personal names, customer names, secrets or environment-specific values into source identifiers.

### 14.2 Project and module organisation

- Organise code by business domain or feature where practical: authentication, users, customers, products, purchasing, sales, inventory, fulfilment, payments, expenses and notifications.
- Keep shared UI components, design tokens, utilities and domain logic in clearly defined shared locations.
- Separate presentation, application/workflow logic, domain rules and data-access responsibilities.
- Keep files focused; split large modules when they become difficult to understand, test or maintain.
- Avoid circular dependencies and avoid importing internal implementation details across feature boundaries.
- Keep configuration separate from business logic.
- Do not create duplicate implementations of the same business rule in multiple screens or services.

### 14.3 Code quality and style

- Use the formatter and linter selected for the project; formatting must be automated and consistent.
- Follow the official style guide for the chosen language and framework.
- Prefer readable, straightforward code over clever or overly compressed expressions.
- Use descriptive names and small, single-purpose functions.
- Keep functions and components focused on one responsibility.
- Avoid deeply nested conditionals; use early returns or clear guard clauses where appropriate.
- Avoid unexplained magic numbers and strings; define named constants or configuration values.
- Use strict typing where the language supports it. Avoid unsafe type casts and untyped escape hatches unless justified and documented.
- Handle errors explicitly. Do not silently swallow exceptions or return misleading success states.
- Validate untrusted input at system boundaries and validate business invariants in the appropriate domain/service layer.
- Use asynchronous operations safely; show loading and failure states and prevent duplicate submissions where relevant.
- Remove dead code, temporary debugging statements and unused dependencies before merging.

### 14.4 Business logic and data integrity

- Keep important business rules in a reusable domain or service layer, not only in UI components.
- Treat stock movements, payment allocations, order approvals and document numbering as transaction-sensitive operations.
- Use database transactions or equivalent atomic operations for multi-step changes that must succeed or fail together.
- Use server-generated timestamps for authoritative audit events; store timestamps in a consistent machine-readable format and format them for display in the UI.
- Store money as integer minor units (for example, pence) or an appropriate precise decimal type; never use binary floating-point arithmetic for financial calculations.
- Store currency explicitly with monetary values. Do not assume every future transaction is GBP.
- Preserve historical prices, commission agreements and transaction snapshots; do not silently rewrite history when current settings change.
- Use explicit status transitions and validate whether a transition is allowed.
- Make retryable operations idempotent where possible, especially payment callbacks, imports, notifications and document-number generation.
- Record who performed sensitive actions, what changed, and when.

### 14.5 Database and API standards

- Use stable primary identifiers; do not rely on names, email addresses or phone numbers as record identity.
- Use consistent foreign-key relationships and enforce referential integrity.
- Add indexes based on real query patterns, especially for customer ownership, order status, dates and frequently searched identifiers.
- Define database constraints for required fields, uniqueness and valid ranges wherever possible.
- Manage schema changes through version-controlled, ordered migrations; do not make undocumented production schema edits.
- Keep API request and response shapes predictable and documented.
- Use consistent HTTP methods and status codes; return structured errors without exposing stack traces or internal secrets.
- Validate authentication and authorisation on every protected server-side operation.
- Paginate potentially large collections and support deliberate filtering and sorting.
- Version public or externally consumed APIs when breaking changes are introduced.

### 14.6 Security and privacy in code

- Never commit API keys, passwords, private keys, access tokens, service-account files or real customer data.
- Keep secrets in approved environment or secret-management facilities; commit only safe example placeholders.
- Treat all client input, uploaded files, external API responses and assistant-generated content as untrusted.
- Enforce access rules on the server/data layer; frontend visibility is not a security boundary.
- Apply least-privilege access to users, services, storage and integrations.
- Avoid logging passwords, tokens, full payment details or unnecessary personal information.
- Use secure, expiring and access-controlled links for private documents.
- Review dependencies and remove packages that are unnecessary or unmaintained.

### 14.7 Testing standards

- Add unit tests for calculations and domain rules, especially pricing, commissions, stock allocation, payment allocation and status transitions.
- Add integration tests for database operations, authentication, authorisation and API workflows.
- Add end-to-end tests for critical journeys such as customer order creation, administrator approval, stock dispatch and payment recording.
- Test permission boundaries, including attempts to access another agent's customers or restricted financial data.
- Test edge cases: partial fulfilment, cancellation, duplicate submissions, concurrent stock allocation, rounding, missing data and failed network requests.
- Use synthetic or anonymised test data; never copy live customer or payment data into test fixtures.
- A bug fix should include a regression test where practical.

### 14.8 Git and contribution workflow

- Use short, descriptive branch names, for example `feature/customer-management`, `fix/stock-allocation-race` and `docs/readme-blueprint`.
- Use Conventional Commits where practical: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:` and `build:`.
- Keep commits focused on one logical change.
- Do not commit generated build output, local environment files, credentials, temporary exports or uploaded customer documents.
- Review the diff before committing; remove accidental formatting churn and unrelated changes.
- Run formatting, linting, type checks and relevant tests before merging.
- Prefer small, reviewable pull requests with a clear purpose, implementation notes and test evidence.
- Update documentation when behaviour, configuration, setup or business rules change.

### 14.9 Documentation and comments

- Document why a non-obvious decision exists, not what an obvious line of code does.
- Explain business rules, assumptions, edge cases and external integration requirements near the relevant implementation.
- Keep public functions, complex services and shared components documented where their contract is not self-evident.
- Update README and setup documentation when developer workflows or project requirements change.
- Keep examples free of real secrets and personal information.

### 14.10 Completion checklist

Before considering a change ready:
- [ ] Naming and folder conventions are followed.
- [ ] Formatting, linting and type checks pass.
- [ ] Relevant tests pass and new business rules have suitable coverage.
- [ ] Permissions are enforced on the backend.
- [ ] Financial and stock operations preserve data integrity.
- [ ] Loading, empty, success and error states are handled.
- [ ] Both Light and Dark themes are supported where UI is affected.
- [ ] No secrets, personal data or temporary debug code are committed.
- [ ] Documentation is updated where necessary.

**Tooling note:** exact formatter, linter, test runner, framework-specific file conventions and CI commands will be recorded here after the technology stack is finalised. Do not introduce a second tool or competing convention without an explicit project decision.


---

## 16. Authentication UI preview

The dedicated `ui` branch contains the first mobile-first Punyalan authentication UI prototype.

- Primary action: Continue with Google (preview only).
- Secondary action: Use a passkey (preview only).
- Includes responsive mobile, tablet and desktop layouts, light/dark preview, sign-in help dialog and PWA manifest/service worker.
- No OAuth, WebAuthn, sessions, API calls or real account recovery are implemented in this phase.

See [Authentication UI Blueprint](docs/auth-ui-blueprint.md) for the UX, visual system, interaction contract, accessibility requirements and acceptance checks.

### GitHub Pages

The `ui` branch is the source for the GitHub Pages deployment workflow at `.github/workflows/deploy-pages.yml`. Every push to `ui` builds the Vite application and deploys the generated `dist` output to GitHub Pages. Configure the repository's Pages build source as **GitHub Actions** (not a branch-folder Jekyll build).

Local preview:

```bash
npm install
npm run dev
npm run build
npm run preview
```
