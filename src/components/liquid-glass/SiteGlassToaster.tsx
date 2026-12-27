import { GlassToaster } from "./glass-toast";
export default function SiteGlassToaster() {
  return <GlassToaster gather={false} side="bottom" align="end" title="Notifications" className="dark text-foreground" />;
}
