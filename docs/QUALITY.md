# Certification and definition of done

Required per asset: ID, semantic version, source URL/ref, original specification, code, dependencies/lockfile if any, design tokens, usage and customization docs, preview screenshots from actual rendered code, test report, license/third-party notices, review date and reviewer. No public customer data.

Hard gates: repeatable build, no uncaught runtime errors, no broken primary interactions, no horizontal overflow at 375/768/1440px, keyboard navigation/focus, reduced-motion support, WCAG 2.2 AA review of applicable criteria (automated + manual), dependency/security and license review, documented limitations. For web pages measure Lighthouse on a documented mobile profile (target performance >=90 and accessibility >=95; scores do not prove WCAG). For motion, capture FPS and device conditions; target 60 FPS on baseline hardware, avoid severe regressions.

Design rubric 100: fidelity to intended spec 25, visual hierarchy and typography 20, spacing and coherence 15, interaction and motion 15, responsiveness 10, accessibility 10, maintainability 5. Pass >=85 and all hard gates; reviewer independent. For commercial reuse require owner approval and commercialClearance=true; no unsupported claims. Baseline and variants assessed blind when practical. Record actual screenshots, metrics and defects. Never fabricate scores.

Promote with a PR to library/<category>/<slug>/<version>/, manifest entry and immutable evidence links. Keep prior versions, record deprecation reason. No direct overwrite of certified release.