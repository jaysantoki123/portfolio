import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Briefcase, FolderGit2, Layers, Mail, User } from "lucide-react";

const items = [
  { icon: User, label: "About", href: "#top" },
  { icon: Layers, label: "Toolkit", href: "#toolkit" },
  { icon: Briefcase, label: "Experience", href: "#experience" },
  { icon: FolderGit2, label: "Work", href: "#work" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

const DockIcon = ({
  icon: Icon,
  label,
  href,
  isLast,
  mouseX,
}: {
  icon: typeof User;
  label: string;
  href: string;
  isLast: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}) => {
  const ref = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const el = ref.current;
    if (!el) return 150;
    const rect = el.getBoundingClientRect();
    return Math.abs(val - (rect.left + rect.width / 2));
  });

  const size = useSpring(
    useTransform(distance, [0, 80, 180], [52, 44, 40]),
    { stiffness: 400, damping: 25, mass: 0.3 }
  );

  return (
    <motion.a
      ref={ref}
      key={label}
      href={href}
      title={label}
      aria-label={label}
      data-cursor={label.toLowerCase()}
      style={{ width: size, height: size }}
      className={`group relative grid place-items-center rounded-[14px] transition-colors ${
        isLast
          ? "bg-ink text-lime hover:bg-ink/90"
          : "text-ink/65 hover:bg-white/70 hover:text-ink"
      }`}
    >
      <Icon className="h-[17px] w-[17px]" />
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-ink/15 bg-white/95 px-2 py-1 font-mono text-[9px] uppercase tracking-wider opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
        {label}
      </span>
    </motion.a>
  );
};

export const Dock = () => {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(Infinity);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Quick navigation"
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
        >
          <div
            className="glass flex items-end gap-0.5 rounded-[20px] p-1.5"
            onMouseMove={(e) => mouseX.set(e.clientX)}
            onMouseLeave={() => mouseX.set(Infinity)}
          >
            {items.map((item, i) => (
              <DockIcon
                key={item.label}
                {...item}
                isLast={i === items.length - 1}
                mouseX={mouseX}
              />
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
