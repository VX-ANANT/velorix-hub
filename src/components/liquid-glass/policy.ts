/** Keep expensive snapshot effects away from phones, crawlers and reduced-motion visits. */
export function allowGlassEffects({ touch, reducedMotion, saveData, userAgent }: { touch: boolean; reducedMotion: boolean; saveData: boolean; userAgent: string }): boolean {
  return !touch && !reducedMotion && !saveData && !/bot|crawler|spider|Google-InspectionTool|Lighthouse/i.test(userAgent);
}
export const CRIMSON_SWEEP = ["#220206", "#800a18", "#e11d48", "#ff758f"];
export function supportEmailUrl(category: string, name: string, email: string, message: string): string {
  return `mailto:service.velorix@gmail.com?subject=${encodeURIComponent(`[VeloRix] ${category}`)}&body=${encodeURIComponent(`Name: ${name.trim()}\nReply to: ${email.trim()}\n\n${message.trim()}`)}`;
}
