const items = [
  "REACT.JS",
  "NODE.JS",
  "EXPRESS",
  "MYSQL",
  "LARAVEL",
  "JWT AUTH",
  "REST APIS",
  "SOCKET.IO",
  "SPRING BOOT",
];

const items2 = [
  "JAVA",
  "BOOTSTRAP",
  "PHP",
  "GIT",
  "POSTMAN",
  "GITHUB",
  "HTML/CSS",
  "FLUTTER",
  "FIREBASE",
];

export const Marquee = () => {
  const row1 = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-5 font-display text-lg font-bold uppercase tracking-tight text-paper sm:px-7 sm:text-2xl">
            {item}
          </span>
          <span className="font-display text-lg text-lime sm:text-2xl">✦</span>
        </span>
      ))}
    </div>
  );

  const row2 = (
    <div className="flex shrink-0 items-center">
      {items2.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-5 font-display text-base font-bold uppercase tracking-tight text-paper/60 sm:px-6 sm:text-xl">
            {item}
          </span>
          <span className="font-display text-base text-tangerine sm:text-xl">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative z-20 overflow-hidden py-3">
      {/* Primary row — tilted band */}
      <div className="-rotate-[1.4deg] scale-[1.03] border-y-2 border-ink bg-ink py-3 sm:py-3.5">
        <div className="marquee overflow-hidden">
          <div className="marquee-track">
            {row1}
            {row1}
          </div>
        </div>
      </div>

      {/* Secondary row — reversed, slightly lower opacity */}
      <div className="mt-1 rotate-[0.8deg] scale-[1.02] border-y border-ink/40 bg-ink/90 py-2 sm:py-2.5">
        <div className="marquee overflow-hidden">
          <div className="marquee-track reverse">
            {row2}
            {row2}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-3 flex max-w-6xl justify-between px-4 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/40 sm:px-6">
        <span>full-stack · security-first</span>
        <span className="hidden sm:inline">building useful things since 2022</span>
      </div>
    </div>
  );
};
