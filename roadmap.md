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
