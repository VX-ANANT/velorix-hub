import { motion } from "framer-motion";

const TrustpilotBadge = () => {
  return (
    <motion.a
      href="https://www.trustpilot.com/review/velorix-esports.tech"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-border/40 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Trustpilot Logo */}
      <div className="flex items-center gap-1.5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
          <path d="M12 1L15.09 7.26L22 8.27L17 13.14L18.18 20.02L12 16.77L5.82 20.02L7 13.14L2 8.27L8.91 7.26L12 1Z" fill="#00B67A" />
        </svg>
        <span className="text-sm font-semibold text-foreground tracking-tight">Trustpilot</span>
      </div>

      {/* Divider */}
      <div className="w-px h-5 bg-border/50" />

      <span className="text-sm text-muted-foreground">Read reviews</span>
    </motion.a>
  );
};

export default TrustpilotBadge;
