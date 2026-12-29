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
- [ ] Homepage player and tournament numbers: waiting on the owner to confirm which are backed by data.
- [ ] Support email mismatch (Contact page vs everywhere else): waiting on the owner.
- [ ] “Registered in India” footer line: waiting on the owner.
- [ ] Public API `/apk/active` says no release is published: waiting on the owner to publish the release in the control panel.
- [ ] “Velorix Games” Google Play profile: waiting on the owner to say whether it is theirs.
- [ ] Drop the Dev label: waiting on a release-signed APK whose own version is not `V1-0.0-Dev`.
