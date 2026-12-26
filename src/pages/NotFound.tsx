import { useLocation } from "@/lib/router-compat";
import { useEffect } from "react";
import ParticleNotFound from "@/components/not-found/ParticleNotFound";

const RECOVERY_LINKS = [
  { label: "Sitemap", href: "/sitemap.xml", note: "every public URL" },
  { label: "llms.txt", href: "/llms.txt", note: "agent site index" },
  { label: "Developer docs", href: "/developers", note: "VeloRix API & MCP" },
  { label: "OpenAPI spec", href: "/openapi.json", note: "OpenAPI 3.1" },
  { label: "JSON API", href: "/api/v1", note: "read-only REST" },
  { label: "MCP handshake", href: "/.well-known/mcp", note: "Streamable HTTP" },
];

const MARKDOWN_BODY = `# 404 Not Found

The requested path does not exist on VeloRix Tournaments.

## Where to look next

${RECOVERY_LINKS.map((l) => `- [${l.label}](${l.href}) — ${l.note}`).join("\n")}
- [Home](/) — VeloRix Tournaments homepage

Contact: service.veloxyra@gmail.com`;

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <ParticleNotFound
      code="404"
      title="You've been eliminated from this page"
      message="Looks like this lobby doesn't exist or the match already ended."
      homeHref="/"
      homeLabel="Back to home"
      accent="#ee2b4b"
      theme="dark"
      dissolve={0.62}
      secondary={
        <button
          type="button"
          className="not-found__home not-found__secondary"
          onClick={() => window.history.back()}
        >
          Go back
        </button>
      }
      extra={
        <nav aria-label="Where to look next" className="not-found__recovery">
          <div className="not-found__links">
            {RECOVERY_LINKS.map((link, index) => (
              <span key={link.href} className="not-found__link-item">
                {index > 0 && (
                  <span className="not-found__sep" aria-hidden="true">
                    ·
                  </span>
                )}
                <a href={link.href} className="not-found__link">
                  {link.label}
                </a>
              </span>
            ))}
          </div>
          <details className="not-found__details">
            <summary className="not-found__summary">
              Where to look next · {location.pathname}
            </summary>
            <pre className="not-found__markdown">{MARKDOWN_BODY}</pre>
          </details>
        </nav>
      }
    />
  );
};

export default NotFound;
