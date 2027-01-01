# Release update
- [ ] Restore Google crawling on the custom domain: blocked by public DNSSEC validation failure; domain registrar settings must be corrected before live indexing checks can pass.
- [x] Fix missing public-site images by forwarding Lovable asset paths on Vercel; validate screenshot responses and add a regression test.
- [x] Remove the intrusive centre hero line.
- [x] Host and connect the public APK with its exact version and size.
- [x] Keep private betas and replace later releases with the first public build.
- [x] Polish download/release presentation using 21st.dev inspiration and verify downloading.

# Liquid-glass integration
- [x] Sanitize glass engine for SSR, crawler access and mobile performance.
- [x] Connect APK actions, contact email form, UID input, FAQ tiles, release tools and notifications.
- [x] Verify mobile/desktop, keyboard navigation, downloads and crawler-visible FAQ content.
- [x] Enable the user-triggered page sweep on touch devices without enabling other shared glass effects there.

# Mobile navigation
- [x] Fix and verify every mobile menu destination, section scroll, and unobstructed taps.

# Preview runtime follow-up
- [ ] Inspect and resolve the recurring `/maintenance` page-load failure after the authenticated preview is available; local route currently loads.

# Search trust signals
- [x] Remove unsupported legality claims and the hard-coded structured-data rating; align age rules.
- [x] Entry-fee wording: owner confirmed some cash-prize tournaments charge entry; wording kept.
- [ ] Paid entry under the Online Gaming Act 2025: waiting on the owner's legal advice or a move to free entry.
- [x] Remove the Google Play score and other typed-in ratings; align age and APK size details.
- [x] Owner confirmed no numbers are backed by data: removed player and tournament counts everywhere.
- [x] Owner confirmed service.veloxyra@gmail.com: Contact page and email form aligned.
- [x] Owner confirmed VeloRix is not registered: footer now says “Based in India”.
- [ ] Public API `/apk/active` says no release is published: waiting on the owner to publish the release in the control panel.
- [x] Owner confirmed “Velorix Games” is not theirs: About, AI facts and organization metadata distinguish them.
- [ ] Drop the Dev label: waiting on a release-signed APK whose own version is not `V1-0.0-Dev`.

# Isolated ink-world pages
- [ ] Build Android-first swipe-driven /experience, original Lynx Onyx story and shader/audio engine.
- [ ] Build /artifacts vault, /Artifacts redirect, shared APK controls and install guide.
- [ ] Verify render, teardown, fallback, navigation, metadata and homepage isolation.
