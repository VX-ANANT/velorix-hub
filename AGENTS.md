# Project rules
- Preserve the Vercel rewrite for `/__l5e/assets-v1/*` to the published Lovable asset host so CDN pointers work for screenshots, frames, and APK downloads on the custom domain.
- Keep current APK metadata in a shared browser-safe release module and reference its CDN pointer; download controls and release details must agree.
- Keep historical release notes separate from the active release; changing the public download must not imply historical builds are available publicly.
- Keep liquid-glass vendor modules and VeloRix wrappers in `src/components/liquid-glass`; preserve MIT notices and exact UI SDK versions because the upstream API is in beta.
- Gate the shared glass engine for touch, reduced-motion, data-saver and crawler visits; use CSS fallbacks and disable page-gather to preserve mobile performance.
- Contact email preparation must not report successful delivery; only the user's email app sends the message.
- Keep the ink-world graphics and Web Audio engine in `src/components/ink-world`, dynamically imported only from the experience/vault pages, so existing routes never load its renderer.
- Use route-local styles and fonts for ink-world pages; preserve homepage source, global styles, release metadata and root metadata to avoid changing the established landing page.
