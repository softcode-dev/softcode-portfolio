import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  GraduationCap,
  HeartHandshake,
  Layers,
  Mail,
  Send,
  Sparkles,
  Target,
} from 'lucide-react'
import { Reveal } from './UI'
import { useLanguage } from '../i18n/LanguageContext'
import { abdumalik } from '../data/abdumalik'

const statColors = ['text-primary', 'text-sky-400', 'text-emerald-400', 'text-amber-400']

export default function AbdumalikResume() {
  const { lang } = useLanguage()
  const copy = abdumalik.copy[lang] || abdumalik.copy.uz
  const text = (value) => (typeof value === 'string' ? value : value?.[lang] || value?.uz || '')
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
            <div className="absolute -bottom-13 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="pulse-badge shadow-lg">
                <span className="pulse-dot" />
                <span>{copy.status}</span>
              </span>
            </div>
          </div>

          <div className="flex-1 text-center lg:text-left space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-2">
                <Sparkles size={14} aria-hidden="true" /> {copy.badge}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-base-content uppercase">
                {abdumalik.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-primary mt-2 flex items-center justify-center lg:justify-start gap-2">
                <Code2 size={20} aria-hidden="true" className="shrink-0" />
                <span>{abdumalik.role}</span>
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {abdumalik.techs.map((tech) => (
                <span key={tech} className="tech-chip">{tech}</span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-base-content/80">
              <div className="flex items-center justify-center lg:justify-start gap-2 min-w-0">
                <Mail size={16} aria-hidden="true" className="text-primary shrink-0" />
                <a href={`mailto:${abdumalik.email}`} className="hover:text-primary transition-colors truncate max-w-[230px]">
                  {abdumalik.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost btn-xs p-1 text-base-content/60 hover:text-primary"
                  title={copy.copyEmail}
                  aria-label={copy.copyEmail}
                >
                  {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                </button>
              </div>
              <a
                href={abdumalik.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center lg:justify-start gap-2 hover:text-primary transition-colors"
              >
                <Send size={16} aria-hidden="true" className="text-primary shrink-0" />
                <span>{abdumalik.telegramDisplay}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={abdumalik.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary gap-2 shadow-lg shadow-primary/20"
              >
                <Send size={16} aria-hidden="true" />
                <span>{copy.telegramBtn}</span>
              </a>
              <a href={`mailto:${abdumalik.email}`} className="btn btn-outline btn-primary gap-2">
                <Mail size={16} aria-hidden="true" />
                <span>{copy.emailBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Highlights */}
      <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {copy.stats.map((stat, idx) => (
          <div key={stat.label} className="profile-card-glow p-4 text-center">
            <div className={`text-2xl sm:text-3xl font-extrabold mb-1 ${statColors[idx % statColors.length]}`}>
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-base-content/70">{stat.label}</div>
          </div>
        ))}
      </Reveal>

      {/* About + Goal */}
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
            React · TypeScript · Tailwind CSS
          </div>
        </Reveal>

        <Reveal className="profile-card-glow p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Target size={20} aria-hidden="true" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.goalTitle}</h2>
            </div>
            <p className="text-base-content/85 leading-relaxed text-sm sm:text-base">{copy.goal}</p>
          </div>
          <div className="mt-6 pt-4 border-t border-base-content/10 flex items-center gap-2 text-xs text-amber-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Full-stack Development
          </div>
        </Reveal>
      </div>

      {/* Skills */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
            <Layers size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.skillsTitle}</h2>
            <p className="text-xs sm:text-sm text-base-content/60">{copy.skillsSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {abdumalik.skillCategories.map((group) => {
            const Icon = group.icon
            return (
              <div key={group.title} className="rounded-xl p-5 bg-base-200/50 border border-base-content/5 space-y-3">
                <div className="flex items-center gap-2.5">
                  <Icon size={18} className={group.color} aria-hidden="true" />
                  <h3 className="font-semibold text-base text-base-content">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tech-chip">{skill}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Experience + Education */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal className="profile-card-glow p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Briefcase size={20} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.experienceTitle}</h2>
              <p className="text-xs sm:text-sm text-base-content/60">{copy.experienceSubtitle}</p>
            </div>
          </div>

          <div className="space-y-6">
            {abdumalik.experience.map((exp) => (
              <div key={exp.company} className="relative pl-6 border-l-2 border-primary/40 space-y-3 timeline-dot">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-base-content">{exp.company}</h3>
                    <span className="badge badge-success badge-sm">{text(exp.badge)}</span>
                  </div>
                  <p className="text-sm font-semibold text-primary mt-0.5">{text(exp.role)}</p>
                  <p className="text-xs text-base-content/60 flex items-center gap-1.5 mt-1">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{text(exp.period)}</span>
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle2 size={14} aria-hidden="true" /> {copy.dutiesLabel}
                  </div>
                  {text(exp.duties).map((duty, idx) => (
                    <div
                      key={duty}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-base-200/40 border border-base-content/5 hover:border-primary/30 hover:bg-base-200/70 transition-all duration-200"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-primary/10 text-primary font-bold text-xs shrink-0 group-hover:bg-primary group-hover:text-primary-content transition-colors">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-base-content/85 leading-snug pt-0.5">{duty}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="profile-card-glow p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <GraduationCap size={20} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.educationTitle}</h2>
              <p className="text-xs sm:text-sm text-base-content/60">{copy.educationSubtitle}</p>
            </div>
          </div>

          <div className="space-y-6">
            {abdumalik.education.map((edu) => (
              <div key={edu.institution} className="relative pl-6 border-l-2 border-emerald-500/40 space-y-2 timeline-dot">
                <h3 className="text-base sm:text-lg font-bold text-base-content">{edu.institution}</h3>
                <p className="text-sm font-medium text-emerald-500">{text(edu.field)}</p>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  {text(edu.period)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Projects */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Globe size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.projectsTitle}</h2>
            <p className="text-xs sm:text-sm text-base-content/60">{copy.projectsSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {abdumalik.projects.map((project) => (
            <div
              key={project.name}
              className="rounded-2xl p-6 bg-base-200/50 border border-base-content/10 flex flex-col justify-between hover:border-primary/40 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-base-content">{project.name}</h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-circle btn-ghost btn-sm text-primary hover:bg-primary/10"
                    title={copy.openProject}
                    aria-label={copy.openProject}
                  >
                    <ExternalLink size={17} aria-hidden="true" />
                  </a>
                </div>

                <div className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                  {project.badge}
                </div>

                <ul className="space-y-2 pt-2 text-sm text-base-content/80">
                  {text(project.desc).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-4 border-t border-base-content/5">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm btn-outline w-full gap-2"
                >
                  <Globe size={15} aria-hidden="true" />
                  <span className="truncate">{project.link.replace('https://', '').replace(/\/$/, '')}</span>
                  <ExternalLink size={14} className="ml-auto shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Soft skills */}
      <Reveal className="profile-card-glow p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
            <HeartHandshake size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.softTitle}</h2>
            <p className="text-xs sm:text-sm text-base-content/60">{copy.softSubtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {abdumalik.softSkills.map((quality) => {
            const Icon = quality.icon
            return (
              <div
                key={text(quality.title)}
                className={`group relative rounded-2xl p-5 bg-base-200/50 border border-base-content/10 ${quality.borderHover} hover:bg-base-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className={`w-11 h-11 rounded-xl ${quality.bg} flex items-center justify-center ${quality.color} mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-base-content group-hover:text-primary transition-colors mb-2">
                  {text(quality.title)}
                </h3>
                <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed">{text(quality.desc)}</p>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Contact */}
      <Reveal className="profile-card-glow p-6 sm:p-8 text-center space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-base-content">{copy.contactTitle}</h2>
        <p className="text-sm sm:text-base text-base-content/70 max-w-xl mx-auto">{copy.contactIntro}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a href={abdumalik.telegram} target="_blank" rel="noreferrer" className="btn btn-primary gap-2">
            <Send size={16} aria-hidden="true" />
            <span>{copy.telegramBtn}</span>
          </a>
          <a href={`mailto:${abdumalik.email}`} className="btn btn-outline btn-primary gap-2">
            <Mail size={16} aria-hidden="true" />
            <span>{copy.emailBtn}</span>
          </a>
          <Link to="/aloqa" className="btn btn-outline gap-2">
            <span>{copy.softcodeBtn}</span>
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
