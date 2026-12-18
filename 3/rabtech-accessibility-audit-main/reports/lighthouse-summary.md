# Lighthouse Accessibility Audit Summary

## Test details

- **Target URL:** https://www.w3.org/
- **Audit date/time:** 2026-12-09, 12:43 PM (GMT+5:30)
- **Lighthouse version:** 13.5.0
- **Browser engine/version shown in report:** Chromium 158.0.0.0
- **Device mode:** Desktop
- **Accessibility score:** 95

## Automated finding reported

### Image elements do not have `[alt]` attributes

- **Affected element shown:** `img`
- **WCAG reference:** 1.1.1 — Non-text Content
- **Status:** Confirmed in the shared Lighthouse result
- **Potential user impact:** Screen-reader users may not receive the information conveyed by an informative image.
- **Recommended remediation:** Add meaningful alternative text to informative images. For decorative images, use an empty `alt` attribute (`alt=""`) so assistive technologies can ignore them.

## Important scope note

This summary records only the Lighthouse result that was shared for this audit. It does not claim that every image on the target website has been inspected manually. Identify the specific image element in the live page and verify whether it is informative or decorative before applying a fix.

## Related project files

- `../docs/manual-checks.md` — manual accessibility checks and their current statuses
- `audit-findings.csv` — structured issue register
