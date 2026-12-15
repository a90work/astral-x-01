import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./Logo";

export const LINKS = [
  { to: "/", label: "Home", n: "01" },
  { to: "/machine", label: "The Machine", n: "02" },
  { to: "/engineering", label: "Engineering", n: "03" },
  { to: "/origin", label: "Our Origin", n: "04" },
  { to: "/gallery", label: "Gallery", n: "05" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${solid || open ? "bg-[#05070b]/70 backdrop-blur-md" : ""}`}>
        <div className="container-x flex h-[72px] items-center justify-between border-b hairline">
          <Link to="/" aria-label="ASTRAL — home">
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {LINKS.slice(1).map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `group relative py-2 font-mono text-[11px] uppercase tracking-[0.24em] transition-colors ${isActive ? "text-[#a9eaff]" : "text-[#8997a5] hover:text-[#e8eef3]"}`
                }
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#a9eaff] transition-transform duration-500 group-hover:scale-x-100" />
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/machine" className="btn btn-sm hidden sm:inline-flex">
              Explore X-01
            </Link>
            <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div className={`fixed inset-0 z-40 bg-[#05070b]/97 backdrop-blur-xl transition-all duration-700 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="container-x flex h-full flex-col justify-center gap-2 pt-16">
          {LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={({ isActive }) =>
                `flex items-baseline gap-4 border-b hairline py-4 transition-all duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${isActive ? "text-[#a9eaff]" : "text-[#e8eef3]"}`
              }
            >
              <span className="font-mono text-[11px] text-[#8997a5]">{l.n}</span>
              <span className="t-display text-4xl">{l.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
