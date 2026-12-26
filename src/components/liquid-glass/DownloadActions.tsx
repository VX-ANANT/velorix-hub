import { Link, useRouter } from "@tanstack/react-router";
import { GlassActionButton } from "./glass-action-button";
import { GlassButtonGroup, GlassButtonGroupItem } from "./glass-button-group";
import { toast } from "./glass-toast";
import { CRIMSON_SWEEP } from "./policy";
import { publicRelease } from "@/data/releases";
import { playDownloadSound } from "@/hooks/useSoundEffect";

/** A real route change earns the sweep; downloading a file does not turn the page. */
export function GlassDownloadLink({ children = "Download APK" }: { children?: string }) {
  const router = useRouter();
  return <GlassActionButton size="lg" material="tinted" className="vx-glass-action" pendingLabel="Opening…" successLabel="Ready" onAction={() => { playDownloadSound(); return router.preloadRoute({ to: "/download" }); }} sweep={{ from: "center", colors: CRIMSON_SWEEP, change: () => router.navigate({ to: "/download" }) }}>{children}</GlassActionButton>;
}
export function GlassApkDownload() {
  return <div className="mt-8 space-y-4">
    <GlassActionButton size="lg" material="tinted" className="vx-glass-action" pendingLabel="Starting…" successLabel="Download requested" resetAfter={2500} onAction={() => {
      playDownloadSound();
      const link = document.createElement("a");
      link.href = publicRelease.url; link.download = publicRelease.filename;
      document.body.appendChild(link); link.click(); link.remove();
      toast.info("Download requested", { description: "Check your browser's downloads. The APK is 30.16 MB." });
    }}>Download APK</GlassActionButton>
    <p className="text-sm text-muted-foreground">{publicRelease.sizeLabel} · <a className="text-primary underline underline-offset-4" href={publicRelease.url} download={publicRelease.filename}>Direct download</a></p>
    <GlassButtonGroup aria-label="Release tools" size="lg" material="tinted" className="vx-glass-tools" tempo="quick">
      <GlassButtonGroupItem onClick={async () => { try { await navigator.clipboard.writeText(publicRelease.sha256); toast.success("Checksum copied"); } catch { toast.error("Couldn't copy", { description: "Select the SHA-256 under Verify this file instead." }); } }}>Copy checksum</GlassButtonGroupItem>
      <GlassButtonGroupItem asChild><Link to="/changelog">Release notes</Link></GlassButtonGroupItem>
    </GlassButtonGroup>
  </div>;
}
