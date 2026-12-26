# Project rules
- Preserve the Vercel rewrite for `/__l5e/assets-v1/*` to the published Lovable asset host so CDN pointers work for screenshots, frames, and APK downloads on the custom domain.
- Keep current APK metadata in a shared browser-safe release module and reference its CDN pointer; download controls and release details must agree.
- Keep historical release notes separate from the active release; changing the public download must not imply historical builds are available publicly.
- Keep liquid-glass vendor modules and VeloRix wrappers in `src/components/liquid-glass`; preserve MIT notices and exact UI SDK versions because the upstream API is in beta.
- Gate the shared glass engine for touch, reduced-motion, data-saver and crawler visits; use CSS fallbacks and disable page-gather to preserve mobile performance.
- Contact email preparation must not report successful delivery; only the user's email app sends the message.
