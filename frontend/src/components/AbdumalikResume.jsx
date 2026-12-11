import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Globe, Layers, Mail, Sparkles } from 'lucide-react'
import { Reveal } from './UI'
import { useLanguage } from '../i18n/LanguageContext'
import { abdumalik } from '../data/abdumalik'

export default function AbdumalikResume() {
  const { lang } = useLanguage()
  const copy = abdumalik.copy[lang] || abdumalik.copy.uz
  const [copied, setCopied] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(abdumalik.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-10">
      {/* Hero */}
      <Reveal className="profile-card-glow p-6 sm:p-8 md:p-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
          <div className="relative shrink-0 profile-avatar-container">
            <div className="profile-avatar-glow w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48">
              {photoFailed ? (
                <div className="grid h-full w-full place-items-center rounded-full bg-base-200 text-5xl font-black text-primary">
                  {abdumalik.initials}
                </div>
              ) : (
                <img
                  src={abdumalik.avatar}
                  alt={abdumalik.name}
                  width="192"
                  height="192"
                  loading="eager"
                  className="profile-avatar-img"
                  onError={() => setPhotoFailed(true)}
                />
              )}
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="pulse-badge shadow-lg">
                <span className="pulse-dot" />
                <span>{copy.status}</span>
              </span>
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-2">
                <Sparkles size={14} aria-hidden="true" /> SoftCode Team • Rezyume
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-base-content">
                {abdumalik.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-primary mt-2">{abdumalik.role}</p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {abdumalik.techs.map((tech) => (
                <span key={tech} className="tech-chip">{tech}</span>
              ))}
            </div>

            <a
              href={`mailto:${abdumalik.email}`}
              className="inline-flex items-center gap-2 text-sm text-base-content/80 hover:text-primary transition-colors break-all"
            >
              <Mail size={16} className="shrink-0 text-primary" aria-hidden="true" />
              {abdumalik.email}
            </a>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a href={`mailto:${abdumalik.email}`} className="btn btn-primary gap-2 shadow-lg shadow-primary/20">
                <Mail size={16} aria-hidden="true" /> {copy.contactTitle}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-outline gap-2"
                aria-label={copy.copyEmail}
              >
                {copied ? <Check size={16} className="text-success" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copy.copyEmail}
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* About + Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal className="profile-card-glow p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles size={20} aria-hidden="true" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.aboutTitle}</h2>
            </div>
            <p className="text-base-content/85 leading-relaxed text-sm sm:text-base">{copy.about}</p>
          </div>
          <div className="mt-6 pt-4 border-t border-base-content/10 flex items-center gap-2 text-xs text-primary font-medium">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {copy.status}
          </div>
        </Reveal>

        <Reveal className="profile-card-glow p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
              <Layers size={20} aria-hidden="true" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.skillsTitle}</h2>
          </div>
          <div className="space-y-4">
            {abdumalik.skills.map((group) => (
              <div key={group.title} className="rounded-xl p-4 bg-base-200/50 border border-base-content/5 space-y-2.5">
                <h3 className="font-semibold text-sm text-base-content">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Projects placeholder */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <Globe size={20} aria-hidden="true" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.projectsTitle}</h2>
        </div>
        <p className="text-sm sm:text-base text-base-content/75 leading-relaxed max-w-2xl">{copy.projectsEmpty}</p>
      </Reveal>

      {/* Contact */}
      <Reveal className="profile-card-glow p-6 sm:p-8 text-center space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.contactTitle}</h2>
        <p className="text-sm sm:text-base text-base-content/70 max-w-xl mx-auto">{copy.contactIntro}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <a href={`mailto:${abdumalik.email}`} className="btn btn-primary gap-2">
            <Mail size={16} aria-hidden="true" /> {abdumalik.email}
          </a>
        </div>
      </Reveal>
    </div>
  )
}
