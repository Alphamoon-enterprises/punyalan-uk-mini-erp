# Punyalan — Authentication UI Blueprint

**Version:** 1.0  
**Scope:** UI prototype only  
**Primary target:** Mobile PWA  
**Secondary layouts:** Tablet and desktop  
**Brand:** Punyalan Ltd.

This is the design and interaction contract for the first authentication experience. It describes the intended interface, not a production authentication implementation.

## 1. Experience goals
- Make first sign-in feel calm, safe and unmistakably Punyalan.
- Keep the primary task obvious: enter the workspace.
- Prefer one clear decision over competing login methods.
- Design for small mobile screens first, then expand the same experience.
- Communicate security without exposing unnecessary technical jargon.
- Keep controls accessible, keyboard-operable and touch-friendly.

## 2. Scope boundaries

### Included in this UI phase
- Punyalan-branded welcome and sign-in screen.
- Google sign-in entry point (visual prototype).
- Passkey entry point (visual prototype).
- Sign-in help dialog.
- Light and dark theme preview.
- Responsive mobile, tablet and desktop layouts.
- Honest preview feedback for non-connected authentication actions.

### Explicitly not included
- Google OAuth or callback handling.
- WebAuthn/passkey registration or verification.
- Password, PIN or device-lock collection.
- User sessions, cookies, tokens or protected routes.
- Database, API or role/permission enforcement.
- Account recovery workflow or real support integration.

The interface must never suggest that a user has authenticated during this prototype.

## 3. Visual direction

### Personality
Quiet confidence, modern business utility, warm and human. Premium through typography, spacing, proportion and detail—not decoration.

### Brand palette

| Token | Value | Usage |
|---|---|---|
| Canvas | #F8F7FC | Main background |
| Surface | #FFFFFF | Form surface |
| Primary | #8B7CF6 | Primary brand/action |
| Accent pink | #E9A4CE | Small brand highlights |
| Accent blue | #A8BDF5 | Supporting illustration detail |
| Accent mint | #9ADCCB | Positive/security detail |
| Main text | #29243D | Headings and body |
| Muted text | #716D82 | Supporting copy |
| Dark canvas | #11111B | Dark theme background |
| Dark surface | #1B1A29 | Dark theme surfaces |

Use semantic status tokens separately. Do not use decorative accent colours to communicate payment, stock or account status.

### Typography
- Primary family: Plus Jakarta Sans.
- Use 400/500 for body and labels, 600/700 for emphasis, 800 sparingly.
- Use tabular numerals for future financial and operational data.
- Keep headings concise and line lengths comfortable.

### Shape, spacing and elevation
- Base spacing rhythm: 4px; use 8px as the common layout step.
- Form controls: 14px radius.
- Main desktop frame: 28px radius.
- Small icon surfaces: 10–13px radius.
- Use restrained shadows; avoid glassmorphism, heavy gradients and nested cards.

### Iconography
- Lucide React only.
- Use consistent 1.75–2px visual stroke weight.
- Icons support labels; they do not replace important text.
- Do not mix icon families or use emoji as interface icons.

## 4. Information hierarchy
1. Punyalan brand.
2. Short welcome headline.
3. One-sentence workspace explanation.
4. Primary action: Continue with Google.
5. Secondary action: Use a passkey.
6. Brief privacy reassurance.
7. Help entry point.
8. Low-emphasis legal/product footer when real destinations are available.

Do not introduce email/password fields unless a later product decision explicitly requires them.

## 5. Responsive composition

### Mobile (primary)
- Single-column, full-height composition.
- Compact top bar with security context and theme control.
- Brand above the welcome heading.
- One-column actions with full-width touch targets.
- No decorative hero panel that pushes sign-in below the fold.
- Keep main actions visible on common 360–430px-wide devices.
- Respect safe areas and dynamic viewport height.

### Tablet
- Centre the sign-in content and keep it readable.
- Use a restrained two-column composition only when it improves balance.
- Do not stretch form controls across the full tablet width.

### Desktop
- Two-part composition: brand story on the left, focused sign-in panel on the right.
- Keep the form at a comfortable maximum width.
- Preserve the same content order and action priority as mobile.

## 6. Interaction contract

| Control | Prototype behaviour | Future production behaviour |
|---|---|---|
| Continue with Google | Show a clear not-connected preview notice | Start OAuth flow |
| Use a passkey | Show a clear not-connected preview notice | Start WebAuthn authentication |
| Theme control | Toggle light/dark preview | Persist preference; support system mode |
| Sign-in help | Open and close an explanatory dialog | Link to recovery/support |
| Dialog close | Close dialog | Close and restore focus |

All controls need visible hover, focus, pressed and disabled states. Never show authentication success until the server confirms it.

## 7. Accessibility and usability
- Target WCAG 2.2 AA contrast.
- Use semantic buttons and labelled dialogs.
- Maintain visible keyboard focus.
- Ensure touch targets are approximately 44–48px or larger.
- Do not communicate state through colour alone.
- Support reduced-motion preferences.
- Keep text legible at 200% zoom.
- Announce transient status feedback to assistive technology.

## 8. PWA and browser considerations
- Serve over HTTPS.
- Provide a valid web app manifest and correctly scoped start URL.
- Test installation on Android Chrome and iOS Safari separately.
- Treat passkeys, push and background capabilities as progressive enhancements because browser/platform support varies.
- Do not claim that the PWA reads a device PIN, fingerprint or face data. WebAuthn delegates local verification to the browser/OS and returns a cryptographic assertion.
- Keep the interface usable when installation is unavailable.

## 9. Quality gates
- Check 320px, 360px, 390px, 430px, tablet and desktop widths.
- Verify no horizontal overflow.
- Verify sign-in actions remain visible on common phone sizes.
- Check keyboard-only navigation and focus visibility.
- Check light and dark contrast.
- Check reduced-motion behaviour.
- Confirm preview notices state authentication is not connected.
- Confirm no credentials, tokens or personal data are collected or stored.

## 10. Next implementation phase
1. Configure Google OAuth and allowed origins.
2. Add server-managed sessions and secure cookie policy.
3. Add WebAuthn registration and authentication endpoints.
4. Add account linking, device management and recovery.
5. Enforce role and record permissions on the backend.
6. Add protected routes only after real session verification.

**Current status:** UI prototype only. No real authentication is performed.