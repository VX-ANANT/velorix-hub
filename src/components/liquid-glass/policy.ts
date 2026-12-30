/** Keep expensive snapshot effects gated unless a user-triggered page sweep explicitly opts in on touch. */
export function allowGlassEffects({ touch, reducedMotion, saveData, userAgent, allowTouch = false }: { touch: boolean; reducedMotion: boolean; saveData: boolean; userAgent: string; allowTouch?: boolean }): boolean {
  return (!touch || allowTouch) && !reducedMotion && !saveData && !/bot|crawler|spider|Google-InspectionTool|Lighthouse/i.test(userAgent);
}
export const CRIMSON_SWEEP = ["#220206", "#800a18", "#e11d48", "#ff758f"];
export function supportEmailUrl(category: string, name: string, email: string, message: string): string {
  return `mailto:service.veloxyra@gmail.com?subject=${encodeURIComponent(`[VeloRix] ${category}`)}&body=${encodeURIComponent(`Name: ${name.trim()}\nReply to: ${email.trim()}\n\n${message.trim()}`)}`;
}
