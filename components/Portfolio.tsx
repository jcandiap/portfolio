import Link from "next/link";
import type { Content } from "@/lib/content";
import { site, skills, type Locale } from "@/lib/site";
import ContactForm from "./ContactForm";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-xs text-accent-soft">{children}</span>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function ButtonLink({ href, primary, children }: { href: string; primary?: boolean; children: React.ReactNode }) {
  const cls = primary
    ? "bg-accent text-white hover:bg-violet-500"
    : "border border-border text-accent-soft hover:border-accent";
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <a
      href={href}
      {...(external && href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${cls}`}
    >
      {children}
    </a>
  );
}

export default function Portfolio({ lang, c }: { lang: Locale; c: Content }) {
  const other: Locale = lang === "en" ? "es" : "en";
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border/60 bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-semibold">{site.name}</a>
          <div className="flex items-center gap-4 text-sm text-muted">
            <a href="#services" className="hidden hover:text-white sm:inline">{c.nav.services}</a>
            <a href="#work" className="hidden hover:text-white sm:inline">{c.nav.work}</a>
            <a href="#experience" className="hidden hover:text-white sm:inline">{c.nav.experience}</a>
            <a href="#contact" className="hidden hover:text-white sm:inline">{c.nav.contact}</a>
            <Link href={`/${other}/`} className="rounded-md border border-border px-2.5 py-1 hover:border-accent hover:text-white">
              {c.switchLang}
            </Link>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-5 pb-16 pt-16 sm:pt-24 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="text-sm font-medium text-accent-soft">{c.hero.eyebrow}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{c.hero.title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{c.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.upwork} primary>{c.hero.ctaPrimary}</ButtonLink>
              <ButtonLink href="#work">{c.hero.ctaSecondary}</ButtonLink>
            </div>
          </div>
          {site.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`${base}${site.photo}`} alt={site.fullName} className="h-40 w-40 rounded-2xl object-cover sm:h-52 sm:w-52" />
          ) : (
            <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-700 text-4xl font-bold sm:h-44 sm:w-44">
              {initials}
            </div>
          )}
        </section>

        <div className="mx-auto grid max-w-5xl gap-4 px-5 sm:grid-cols-3">
          {c.hero.stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-surface p-5">
              <div className="text-2xl font-bold text-accent-soft">{s.value}</div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>

        <Section id="services" title={c.services.title} intro={c.services.intro}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.items.map((s) => (
              <div key={s.title} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" title={c.work.title} intro={c.work.intro}>
          <div className="grid gap-6">
            {c.work.items.map((w) => (
              <article key={w.title} className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-xs uppercase tracking-wide text-accent-soft">{w.context}</p>
                <h3 className="mt-1 text-xl font-semibold">{w.title}</h3>
                <dl className="mt-4 grid gap-4 md:grid-cols-3">
                  {(
                    [
                      [c.work.labels.problem, w.problem],
                      [c.work.labels.solution, w.solution],
                      [c.work.labels.result, w.result],
                    ] as const
                  ).map(([label, text]) => (
                    <div key={label}>
                      <dt className="text-sm font-medium text-white">{label}</dt>
                      <dd className="mt-1 text-sm text-muted">{text}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  {w.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title={c.side.title}>
          <div className="grid gap-4 sm:grid-cols-3">
            {c.side.items.map((p) => (
              <a
                key={p.name}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <p className="mt-4 text-sm text-accent-soft group-hover:underline">{c.side.cta} →</p>
              </a>
            ))}
          </div>
        </Section>

        <Section id="skills" title={c.skills.title}>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="rounded-xl border border-border bg-surface p-5">
                <h3 className="text-sm font-medium text-muted">{group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title={c.experience.title}>
          <ol className="space-y-6 border-l border-border pl-6">
            {c.experience.jobs.map((j) => (
              <li key={j.role + j.dates} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {j.role} · <span className="text-accent-soft">{j.company}</span>
                  </h3>
                  <span className="text-sm text-muted">{j.dates}</span>
                </div>
                {j.points.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-xl font-semibold">{c.experience.educationTitle}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {c.experience.education.map((e) => (
              <div key={e.degree} className="rounded-xl border border-border bg-surface p-5">
                <div className="font-semibold">{e.degree}</div>
                <div className="mt-1 text-sm text-muted">
                  {e.school} · {e.dates}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-5 pb-20 pt-8">
          <div className="rounded-2xl border border-accent/40 bg-gradient-to-br from-violet-950 to-surface p-8 sm:p-12">
            <h2 className="text-2xl font-semibold sm:text-3xl">{c.contact.title}</h2>
            <p className="mt-3 max-w-2xl text-muted">{c.contact.text}</p>
            {site.web3formsKey && <ContactForm accessKey={site.web3formsKey} t={c.contact.form} />}
            {site.web3formsKey && <p className="mt-8 text-sm text-muted">{c.contact.form.or}</p>}
            <div className={`${site.web3formsKey ? "mt-3" : "mt-6"} flex flex-wrap gap-3`}>
              <ButtonLink href={site.upwork} primary>{c.contact.upwork}</ButtonLink>
              <ButtonLink href={site.linkedin}>{c.contact.linkedin}</ButtonLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {site.fullName} ·{" "}
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a> ·{" "}
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a> · {c.footer}
      </footer>
    </>
  );
}
