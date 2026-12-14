import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  User,
  Headphones,
  LayoutGrid,
  Bookmark,
} from "lucide-react";
import { features } from "../data/features";
import logo from "../assets/Asset 3.png";
import logo2 from "../assets/Asset 5.png";

const menus = [
  {
    label: "Getting started",
    items: [
      {
        title: "Quick start guide",
        desc: "Set up your OS in minutes",
        href: "#",
      },
      {
        title: "Set up a workspace",
        desc: "Create your first workspace",
        href: "/workspaces",
      },
      {
        title: "Video tutorials",
        desc: "Watch and learn step by step",
        href: "#",
      },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "API documentation", desc: "Build with Arazen APIs", href: "#" },
      { title: "Release notes", desc: "See what's new", href: "#" },
      { title: "FAQs", desc: "Quick answers to common questions", href: "#" },
    ],
  },
  {
    label: "Support",
    items: [
      { title: "Contact support", desc: "Talk to our team", href: "#" },
      { title: "Report a problem", desc: "Tell us what went wrong", href: "#" },
      { title: "System status", desc: "Check service uptime", href: "#" },
    ],
  },
];

const sections = [
  {
    id: "Features",
    label: "Features",
    items: features.map((f) => ({
      title: f.title,
      desc: f.desc,
      href: `/${f.slug}`,
      icon: f.icon,
    })),
  },
  ...menus.map((m) => ({ id: m.label, label: m.label, items: m.items })),
];

const accountPerks = [
  { icon: LayoutGrid, label: "Manage your workspaces" },
  { icon: Bookmark, label: "Save articles to read later" },
  { icon: Headphones, label: "Get personalised support" },
];

function SmartLink({ href, children, ...props }) {
  return href.startsWith("/") ? (
    <Link to={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

const focusCls =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40";

export default function Navbar() {
  const [openId, setOpenId] = useState(null); // what is open right now
  const [shownId, setShownId] = useState(null); // what the panel renders (keeps content while fading out)
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState("Features");
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef(null);
  const { pathname } = useLocation();

  const [profileOpen, setProfileOpen] = useState(false);

  const megaOpen = openId !== null && openId !== "profile";
  const section = sections.find((s) => s.id === shownId);

  const show = (id) => {
    clearTimeout(timer.current);
    setOpenId(id);
    setShownId(id);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpenId(null), 100);
  };
  const closeAll = () => {
    clearTimeout(timer.current);
    setOpenId(null);
    setMobileOpen(false);
    setProfileOpen(false);
  };
  const toggle = (id) => (openId === id ? closeAll() : show(id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeAll();
    setMobileSection("Features");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeAll();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || profileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, profileOpen]);

  const rise = (i) => ({
    className: `transition-all duration-500 ease-out ${
      profileOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
    }`,
    style: { transitionDelay: profileOpen ? `${150 + i * 70}ms` : "0ms" },
  });

  return (
    <>
      <style>{`
        @keyframes navIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .nav-in { animation: navIn .35s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .nav-in { animation: none; } }
      `}</style>

      {/* Blurred page backdrop */}
      <div
        onClick={closeAll}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-white/40 backdrop-blur-md transition-opacity duration-300 ${
          openId ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        onMouseEnter={() => clearTimeout(timer.current)}
        onMouseLeave={hide}
        className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur transition-colors duration-300 ${
          scrolled || openId ? "border-gray-200" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Brand */}
          <Link
            to="/"
            onMouseEnter={() => setOpenId(null)}
            className={`rounded-md ${focusCls}`}
          >
            <img src={logo} alt="Arazen" className="h-8 w-auto" />
          </Link>

          {/* Desktop triggers */}
          <nav className="hidden items-center gap-1 lg:flex">
            {sections.map((s) => {
              const open = openId === s.id;
              const active = s.items.some((it) => it.href === pathname);
              return (
                <button
                  key={s.id}
                  onMouseEnter={() => show(s.id)}
                  onFocus={() => show(s.id)}
                  onClick={() => toggle(s.id)}
                  aria-expanded={open}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${focusCls} ${
                    open ? "text-brand-purple" : "text-brand-gray"
                  } ${megaOpen && !open ? "opacity-40" : ""}`}
                >
                  {s.label}
                  <span
                    className={`absolute inset-x-4 bottom-1 h-px origin-left bg-brand-orange transition-transform duration-300 ${
                      open || active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setOpenId(null);
                setMobileOpen(false);
                setProfileOpen(true);
              }}
              aria-label="Open account"
              className={`flex h-10 w-10 items-center justify-center rounded-full text-brand-gray transition-all duration-200 hover:bg-brand-purple/10 hover:text-brand-purple active:scale-90 ${focusCls}`}
            >
              <User className="h-5 w-5" />
            </button>

            {/* Mobile toggle */}
            <button
              onClick={() => {
                setOpenId(null);
                setMobileOpen(!mobileOpen);
              }}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full text-brand-gray transition hover:bg-gray-100 active:scale-90 lg:hidden ${focusCls}`}
            >
              <Menu
                className={`absolute h-5 w-5 transition-all duration-300 ${mobileOpen ? "rotate-90 opacity-0" : ""}`}
              />
              <X
                className={`absolute h-5 w-5 transition-all duration-300 ${mobileOpen ? "" : "-rotate-90 opacity-0"}`}
              />
            </button>
          </div>
        </div>

        {/* Full-width mega menu (desktop) */}
        <div
          className={`absolute inset-x-0 top-full hidden border-b border-gray-100 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out lg:block ${
            megaOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
        >
          {section && (
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-10">
              <p
                key={`t-${section.id}`}
                className="nav-in col-span-3 text-2xl font-semibold text-brand-gray"
              >
                {section.label}
              </p>
              <ul className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-7">
                {section.items.map((it, i) => (
                  <li
                    key={`${section.id}-${it.title}`}
                    className="nav-in"
                    style={{ animationDelay: `${i * 35}ms` }}
                  >
                    <SmartLink
                      href={it.href}
                      className={`group/item block rounded-md ${focusCls}`}
                    >
                      <span
                        className={`inline bg-gradient-to-r from-brand-orange to-brand-orange bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 text-base font-medium transition-all duration-300 group-hover/item:bg-[length:100%_1px] group-hover/item:text-brand-purple ${
                          pathname === it.href
                            ? "text-brand-purple"
                            : "text-brand-gray"
                        }`}
                      >
                        {it.title}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-gray-500">
                        {it.desc}
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        <div
          className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col bg-gray-50 transition-all duration-300 lg:hidden ${
            mobileOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
            {sections.map((s) => {
              const open = mobileSection === s.id;
              const tiles = s.id === "Features";
              return (
                <div
                  key={s.id}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${
                    open ? "border-brand-purple/30" : "border-gray-200"
                  }`}
                >
                  <button
                    onClick={() => setMobileSection(open ? null : s.id)}
                    aria-expanded={open}
                    className={`flex w-full items-center justify-between px-4 py-4 text-left font-semibold ${
                      open ? "text-brand-purple" : "text-brand-gray"
                    }`}
                  >
                    {s.label}
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        open ? "bg-brand-purple text-white" : "bg-gray-100"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  {open && (
                    <div
                      className={`nav-in px-3 pb-3 ${
                        tiles ? "grid grid-cols-2 gap-2" : "space-y-1"
                      }`}
                    >
                      {s.items.map((it, i) => {
                        const Icon = it.icon;
                        const on = pathname === it.href;
                        return (
                          <SmartLink
                            key={it.title}
                            href={it.href}
                            onClick={closeAll}
                            className={`rounded-xl border p-3 active:scale-[0.98] ${
                              tiles ? "flex flex-col gap-2" : "block"
                            } ${
                              on
                                ? "border-brand-purple/40 bg-brand-purple/10"
                                : "border-gray-100 bg-gray-50"
                            }`}
                          >
                            {Icon && (
                              <span
                                className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${
                                  i % 2 === 0
                                    ? "bg-brand-orange"
                                    : "bg-brand-purple"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                            )}
                            <span
                              className={`text-sm font-medium leading-snug ${
                                on ? "text-brand-purple" : "text-brand-gray"
                              }`}
                            >
                              {it.title}
                            </span>
                            {!tiles && (
                              <span className="mt-0.5 block text-xs text-gray-500">
                                {it.desc}
                              </span>
                            )}
                          </SmartLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-t border-gray-200 bg-white p-4">
            <button
              onClick={() => {
                setMobileOpen(false);
                setProfileOpen(true);
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-orange via-brand-orange to-brand-purple bg-[length:200%_100%] bg-left py-3 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition-all duration-500 hover:bg-right hover:shadow-brand-purple/30 active:scale-[0.98] ${focusCls}`}
            >
              <User className="h-4 w-4" /> Sign up or log in
            </button>
          </div>
        </div>
      </header>

      {/* Account modal (slides in from right) */}
      <div
        onClick={() => setProfileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          profileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Arazen account"
        className={`fixed bottom-4 right-4 top-4 z-[70] flex w-[calc(100%-2rem)] max-w-3xl flex-col overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-10 ${
          profileOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible translate-x-[110%] opacity-0"
        }`}
      >
        {/* <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-orange to-brand-purple" /> */}
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-normal text-brand-gray">
            Arazen account
          </h2>
          <button
            onClick={() => setProfileOpen(false)}
            aria-label="Close"
            className={`flex h-10 w-10 items-center justify-center rounded-full text-brand-gray transition duration-300 hover:rotate-90 hover:bg-gray-100 ${focusCls}`}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Logo + heading */}
        <div className="my-auto py-10">
          <div
            {...rise(0)}
            className={`${rise(0).className} flex justify-center`}
          >
            <img src={logo2} alt="Arazen" className="h-14 w-auto" />
          </div>

          <h3
            {...rise(1)}
            className={`${rise(1).className} mt-12 text-center text-3xl font-normal text-brand-gray`}
          >
            Log in to your Arazen account
          </h3>

          {/* Perks */}
          <div className="mx-auto mt-12 w-full max-w-md">
            <p {...rise(2)} className={`${rise(2).className} text-gray-500`}>
              With an Arazen account, you can
            </p>
            <ul className="mt-6 space-y-5">
              {accountPerks.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  {...rise(3 + i)}
                  className={`${rise(3 + i).className} group/perk flex items-center gap-4 text-gray-500`}
                >
                  <Icon className="h-6 w-6 shrink-0 text-gray-400 transition-colors duration-200 group-hover/perk:text-brand-purple" />
                  <span className="transition-colors duration-200 group-hover/perk:text-brand-gray">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div {...rise(6)} className={`${rise(6).className} mt-12`}>
              <button
                className={`w-full rounded-full bg-gradient-to-r from-brand-orange via-brand-orange to-brand-purple bg-[length:200%_100%] bg-left py-[1.8vh] text-base font-semibold text-white shadow-lg shadow-brand-orange/30 transition-all duration-500 hover:bg-right hover:shadow-brand-purple/30 active:scale-[0.98] ${focusCls}`}
              >
                Sign up or log in to Arazen account
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className={`mx-auto mt-5 block text-center text-brand-orange transition-colors duration-200 hover:text-brand-purple ${focusCls}`}
              >
                Learn more about Arazen accounts
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
