/**
 * Official PRACHURYA logo
 */
export function PrachuryaLogo({ size = 220 }: { size?: number }) {
  return (
    <div
      className="group relative"
      style={{ width: size, height: size }}
      aria-label="PRACHURYA logo"
    >
      <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-spin-slow" />
      <div className="absolute -inset-2 rounded-full animate-pulse-ring border border-emerald-400/50" />
      <div
        className="absolute inset-0 rounded-full opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow:
            "0 0 40px rgba(56,189,248,0.35), 0 0 80px rgba(77,255,136,0.25)",
        }}
      />
      <img
        src="https://media.licdn.com/dms/image/v2/D560BAQHV22uXjgYecg/company-logo_200_200/company-logo_200_200/0/1697549214252?e=2147483647&v=beta&t=XZ5BGtH6KqxJ5L7mnezxsAtPPxfNl5JolVrDbZ1M-Q4"
        alt="PRACHURYA — ignite, inspire"
        width={size}
        height={size}
        className="relative h-full w-full rounded-full object-contain transition-transform duration-500 group-hover:scale-105"
        draggable={false}
      />
    </div>
  );
}