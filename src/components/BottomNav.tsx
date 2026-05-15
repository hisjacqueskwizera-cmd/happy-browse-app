import { Link } from "@tanstack/react-router";
import { Camera, ShoppingBag, Mail } from "lucide-react";

const items = [
  { to: "/", label: "Work", Icon: Camera, exact: true },
  { to: "/store", label: "Store", Icon: ShoppingBag, exact: false },
  { to: "/contact", label: "Contact", Icon: Mail, exact: false },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed lg:absolute bottom-3 left-3 right-3 z-40 lg:z-30">
      <ul className="flex items-stretch justify-between gap-1.5 rounded-full bg-foreground/95 backdrop-blur-md p-1.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
        {items.map(({ to, label, Icon, exact }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              activeProps={{ className: "bg-coral text-background" }}
              activeOptions={{ exact: !!exact }}
              className="group flex flex-col items-center justify-center gap-0.5 rounded-full px-3 py-2 text-background/70 transition active:scale-95"
            >
              <Icon className="w-5 h-5" />
              <span className="text-[0.62rem] font-medium tracking-[0.14em] uppercase">
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
