export const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-paper" aria-hidden="true">
      {/* iOS colour fields behind the frosted layers */}
      <div
        className="blob"
        style={{
          width: "46vw",
          height: "46vw",
          top: "-12vw",
          right: "-8vw",
          background: "rgba(216,255,62,0.85)",
          animationDelay: "-4s",
        }}
      />
      <div
        className="blob"
        style={{
          width: "40vw",
          height: "40vw",
          top: "28%",
          left: "-14vw",
          background: "rgba(185,212,255,0.95)",
          animationDelay: "-10s",
        }}
      />
      <div
        className="blob"
        style={{
          width: "38vw",
          height: "38vw",
          bottom: "-8vw",
          right: "6vw",
          background: "rgba(255,194,221,0.9)",
          animationDelay: "-16s",
        }}
      />
      <div
        className="blob"
        style={{
          width: "32vw",
          height: "32vw",
          bottom: "18%",
          left: "26%",
          background: "rgba(203,185,255,0.75)",
          animationDelay: "-7s",
        }}
      />

      {/* subtle paper grain + engineering grid */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div
        className="absolute inset-0 opacity-[0.22] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.32'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-paper/20 via-paper/10 to-paper/70" />
    </div>
  );
};
