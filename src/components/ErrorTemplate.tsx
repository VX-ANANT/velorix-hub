import type { ReactNode } from "react";
import type { LucideIcon } from "@/lib/icons";
import ParticleNotFound from "@/components/not-found/ParticleNotFound";

export interface ErrorTemplateProps {
  code: string;
  badge: string;
  Icon: LucideIcon;
  title: string;
  description: string;
  errorTag: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryAction?: "back" | "reload";
  secondaryLabel?: string;
  accentHue?: number; // optional override (HSL hue)
  extra?: ReactNode;
}

const ErrorTemplate = ({
  code,
  badge,
  title,
  description,
  errorTag,
  primaryHref = "/",
  primaryLabel = "Respawn at Home",
  secondaryAction = "back",
  secondaryLabel = "Go Back",
  extra,
}: ErrorTemplateProps) => {
  const handleSecondary = () => {
    if (secondaryAction === "reload") window.location.reload();
    else window.history.back();
  };

  return (
    <ParticleNotFound
      code={code}
      title={title}
      message={description}
      homeHref={primaryHref}
      homeLabel={primaryLabel}
      accent="#ee2b4b"
      theme="dark"
      dissolve={0.62}
      secondary={
        <button
          type="button"
          className="not-found__home not-found__secondary"
          onClick={handleSecondary}
        >
          {secondaryLabel}
        </button>
      }
      extra={
        <>
          {extra}
          <p className="not-found__meta">
            <span>{badge}</span>
            <span className="not-found__sep" aria-hidden="true">
              ·
            </span>
            <span className="font-mono">{errorTag}</span>
          </p>
        </>
      }
    />
  );
};

export default ErrorTemplate;
