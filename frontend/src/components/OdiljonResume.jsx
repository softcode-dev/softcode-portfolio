import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Code, GitBranch, GraduationCap, Phone, Send, Target } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { odiljon, odiljonCopy } from '../data/odiljon'

const sectionClass = 'scroll-mt-28 rounded-2xl border border-base-content/10 bg-base-300 p-5 sm:p-8'
const headingClass = 'text-2xl font-bold tracking-tight sm:text-3xl'
const descriptionClass = 'break-words leading-relaxed text-base-content/80'

export default function OdiljonResume() {
  const { lang } = useLanguage()
  const [photoFailed, setPhotoFailed] = useState(false)
  const copy = odiljonCopy[lang] || odiljonCopy.uz
  const sections = [
    ['about', copy.about],
    ['skills', copy.skills],
    ['projects', copy.projects],
    ['contact', copy.contact],
  ]

  return (
    <article aria-labelledby="odiljon-name" className="space-y-6 sm:space-y-8">
      <header className="grid overflow-hidden rounded-3xl border border-base-content/10 bg-base-300 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex items-center justify-center bg-linear-to-br from-primary/15 via-base-200 to-base-300 px-5 pt-6 sm:p-8 md:border-e md:border-base-content/10">
          {photoFailed ? (
            <div
              aria-hidden="true"
              className="grid aspect-square w-full max-w-52 place-items-center rounded-2xl border border-primary/25 bg-base-200 text-4xl font-bold text-primary sm:max-w-64 md:max-w-none"
            >
              {odiljon.initials}
            </div>
          ) : (
            <img
              src={odiljon.avatar}
              alt={odiljon.name}
              width="1254"
              height="1254"
              fetchPriority="high"
              onError={() => setPhotoFailed(true)}
              className="aspect-square w-full max-w-52 rounded-2xl border border-primary/25 object-cover sm:max-w-64 md:max-w-none"
            />
          )}
        </div>
        <div className="flex min-w-0 flex-col items-start justify-center p-5 sm:p-8 lg:p-10">
          <p className="eyebrow">SoftCode_dev</p>
          <h1 id="odiljon-name" className="mt-3 text-[clamp(1.85rem,4.4vw,3.5rem)] font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">{odiljon.name}</h1>
          <p className="mt-3 text-lg font-semibold text-primary sm:text-xl">{odiljon.role}</p>
          <p className="mt-2 text-sm text-base-content/75">{copy.school}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {odiljon.techs.map(tech => <span key={tech} className="tech-chip">{tech}</span>)}
          </div>
          <div className="mt-6 flex w-full flex-wrap gap-3">
            <a href="#odiljon-contact" className="btn btn-primary min-h-11 gap-2">
              {copy.contact} <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="#odiljon-projects" className="btn btn-outline min-h-11 gap-2">
              {copy.projects} <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <nav aria-labelledby="odiljon-name" className="flex flex-wrap gap-1 rounded-2xl border border-base-content/10 bg-base-300 p-2">
        {sections.map(([id, title]) => (
          <a key={id} href={`#odiljon-${id}`} className="btn btn-ghost min-h-11 text-sm hover:bg-primary/10 hover:text-primary">
            {title}
          </a>
        ))}
      </nav>

      <section id="odiljon-about" tabIndex={-1} className={sectionClass}>
        <h2 className={headingClass}>{copy.about}</h2>
        <p className={`mt-4 max-w-prose ${descriptionClass}`}>{copy.bio}</p>
        <div className="mt-6 grid gap-4 border-t border-base-content/10 pt-6 sm:grid-cols-2">
          {[[GraduationCap, copy.education, copy.study], [Target, copy.goal, copy.ambition]].map(([Icon, title, detail]) => (
            <div key={title} className="flex items-start gap-3 rounded-xl bg-base-200/70 p-4">
              <Icon size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className={`mt-1 text-sm ${descriptionClass}`}>{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="odiljon-skills" tabIndex={-1} className={sectionClass}>
        <h2 className={headingClass}>{copy.skills}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {odiljon.skills.map((skills, index) => (
            <div key={copy.categories[index]} className="min-w-0 rounded-xl border border-base-content/10 bg-base-200/70 p-4">
              <h3 className="flex items-start gap-2 font-semibold">
                <Code size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /> {copy.categories[index]}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map(skill => <li key={skill} className="tech-chip">{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-base-content/10 pt-6">
          <h3 className="text-lg font-semibold">{copy.soft}</h3>
          <ul className={`mt-3 max-w-prose list-disc space-y-2 ps-5 marker:text-primary ${descriptionClass}`}>
            {copy.softItems.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section id="odiljon-projects" tabIndex={-1} className={sectionClass}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className={headingClass}>{copy.projects}</h2>
          <span className="badge badge-primary badge-outline">{copy.status}</span>
        </div>
        <p className={`mt-4 max-w-prose ${descriptionClass}`}>{copy.projectText}</p>
      </section>

      <section id="odiljon-contact" tabIndex={-1} className={sectionClass}>
        <h2 className={headingClass}>{copy.contact}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {odiljon.contacts.map((contact, index) => {
            const Icon = [Phone, Send, GitBranch][index]
            const external = contact.href.startsWith('https:')
            return (
              <li key={contact.href} className="min-w-0">
                <a
                  href={contact.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-base-content/10 bg-base-200/70 px-4 py-3 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary/10"
                >
                  <Icon size={18} className="shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{contact.label}</span>
                  {external && <ArrowUpRight size={15} className="shrink-0 text-base-content/60" aria-hidden="true" />}
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </article>
  )
}
