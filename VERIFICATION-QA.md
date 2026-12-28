# Verification & QA Status

**Date:** 2026-12-28  
**Branch:** `arena/b19f2166-drsaikatdas`  
**Source commit:** `b5825f03d64baabb010cede6a87ffe623249a3aa`

## Completed local checks

The following checks were run against the current branch using local static servers and headless Chromium with mobile emulation.

- Layout checks passed at **320, 390, 768 and 1440 px**: no horizontal overflow, broken images, missing Bengali font, JavaScript errors or failed local resources.
- All **12 non-homepage HTML pages** loaded at **1440 px and 390 px** without horizontal overflow, broken images or local resource errors. This includes the article renderer and `404.html`.
- Mobile navigation, Escape focus return, language/theme persistence, symptom helper, chamber schedule tabs, article search and FAQ interactions passed.
- Keyboard arrow navigation for symptom and chamber-schedule tabs passed.
- Homepage booking validation, Bangladesh mobile validation, chamber-specific Sunday slots and WhatsApp recipient/message payload passed.
- Contact form accepted Bengali mobile digits and generated the correct WhatsApp handoff.
- Print styles passed: navigation/footer are hidden and main content remains available.
- Axe WCAG A/AA scans passed with **zero violations** on all **13 HTML pages** in both light and dark modes (**26 scans**), including services, vaccine, resources, article and 404. The audit waits for the theme transition before scanning.
- A dark-mode contrast issue on the vaccine age badges was fixed; the expanded scan then passed.
- Responsive portrait sources were verified against the actual files: `doctor.webp` is **1000×1500**, `doctor-small.webp` is **500×750**, and the new `doctor-650.webp` / `doctor-medium.webp` variants are **650×975** / **750×1125**. The 412 px / 1.75× mobile viewport now selects the 650 px variant instead of the largest file. The previously observed `naturalWidth` value is the browser's density-corrected `srcset`/`sizes` value, not a damaged image.
- Self-hosted font cleanup removed the unused Hind Siliguri 500 subsets and normalized nonstandard CSS weights. The local homepage run used 13 font requests instead of 15, saving about 85 KB of font payload.
- Static verification passed for **427 local HTML/CSS references**, all JavaScript `node --check` checks and `git diff --check`.
- Latest local production-like Lighthouse runs (gzip/cache-enabled test server): **desktop preset Performance 99** and **mobile emulation Performance 83**; Accessibility, Best Practices and SEO were **100** in both. Recent local mobile runs ranged from 76–84, so these are variable local measurements, **not a GitHub Pages production performance certification**.
- Follow-up fixes applied during this phase: removed the redundant brand-link accessible-name override, increased chamber phone-link touch-target height, added responsive portrait variants, cleaned font weights, fixed vaccine dark-mode contrast, removed the unverified personal COVID-19 claim, and qualified the 2023 chamber entry as listing-based information.

Detailed machine-readable results from the runs are retained in the QA workspace, not in the website artifact.

## Still requiring real-world verification

These items cannot be completed by local automated testing alone:

- [ ] Doctor/chamber direct confirmation of current professional roles and BMDC registration.
- [ ] Confirmation of current chamber addresses, phone/WhatsApp numbers, schedules and any fees displayed.
- [ ] Permission to use the doctor’s photograph and Facebook profile.
- [ ] Physical Android, iPhone/Safari and tablet testing.
- [ ] Live WhatsApp delivery, telephone calls and external map navigation.
- [ ] Post-deployment browser smoke test for the deployment from this branch.
- [ ] Doctor-approved English translation of long-form biography/article content, if full translation is desired.

## Test limitations

- Browser testing used headless Chromium with mobile emulation, not physical devices.
- The WhatsApp popup was created during testing, but external navigation could not complete because WhatsApp is outside the sandbox's permitted hosts. The generated recipient and message payload were verified instead.
- Lighthouse measurements depend on the local server, emulation and run conditions. Cache-TTL warnings also depend on the hosting server's headers and are not a site-code defect by themselves.
- Chamber values were not changed during this QA phase. Unverified About wording was removed or explicitly qualified; this does not confirm the underlying professional or chamber facts.
- The earlier GitHub Pages deployment succeeded; browser smoke testing remains pending for the deployment from this branch.

## Deployment note

This document records verification status only. It does not certify completion of the pending real-world checks, and deployment does not change that limitation.
