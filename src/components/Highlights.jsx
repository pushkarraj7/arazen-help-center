import { Link } from "react-router-dom";

const items = [
  {
    title: "Get started with your workspace",
    desc: "Set up your workspace, invite your team and connect your tools with step-by-step guides.",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80",
    span: "md:col-span-10",
    height: "min-h-[400px]",
    wide: true,
    primary: { label: "Setup guides", to: "/workspaces" },
    secondary: { label: "Invite your team", to: "/workspaces" },
  },
  {
    title: "See your business at a glance",
    desc: "Track performance, spot trends and act faster with live dashboards.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-7",
    height: "min-h-[480px]",
    wide: true,
    primary: { label: "Business Pulse help", to: "/business-pulse" },
    secondary: { label: "Reports", to: "/business-pulse" },
  },
  {
    title: "Let workflows do the work",
    desc: "Build rules once, save hours every week.",
    img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80",
    span: "md:col-span-3",
    height: "min-h-[480px]",
    primary: { label: "Automations", to: "/automations" },
  },
  {
    title: "Teams, tasks and files in sync",
    desc: "Share updates and stay aligned.",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
    span: "md:col-span-3",
    height: "min-h-[480px]",
    primary: { label: "Projects & tasks", to: "/projects-tasks" },
  },
  {
    title: "Full control over access and security",
    desc: "Manage roles, permissions and settings from one place, so your data stays safe.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-7",
    height: "min-h-[480px]",
    wide: true,
    primary: { label: "Control Center help", to: "/control-center" },
    secondary: { label: "Permissions", to: "/control-center" },
  },
];

const btn =
  "inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5";

export default function Highlights() {
  return (
    <section className="mx-auto px-6 pb-24">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-10">
        {items.map((it) => (
          <article
            key={it.title}
            className={`group relative flex overflow-hidden rounded-[28px] shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/20 ${it.span} ${it.height}`}
          >
            <img
              src={it.img}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
            />
            <div
              className={`absolute inset-0 ${
                it.wide
                  ? "bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                  : "bg-gradient-to-t from-black/85 via-black/45 to-black/10"
              }`}
            />

            <div
              className={`relative flex flex-col justify-end ${
                it.wide ? "p-8 sm:p-12 md:max-w-[60%]" : "p-6 sm:p-7"
              }`}
            >
              <h3
                className={`font-semibold leading-tight tracking-tight text-white ${
                  it.wide ? "text-3xl sm:text-5xl" : "text-2xl"
                }`}
              >
                {it.title}
              </h3>
              <p
                className={`mt-3 text-white/85 ${
                  it.wide ? "max-w-md text-base sm:text-lg" : "text-sm"
                }`}
              >
                {it.desc}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={it.primary.to}
                  className={`${btn} bg-brand-purple text-white hover:shadow-lg hover:shadow-brand-purple/40`}
                >
                  {it.primary.label}
                </Link>
                {it.secondary && (
                  <Link
                    to={it.secondary.to}
                    className={`${btn} bg-white/85 text-brand-gray backdrop-blur hover:bg-white`}
                  >
                    {it.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
