import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Layout, Server, Database, Wrench, BrainCircuit, MapPin, Phone, Send, Mail, Camera, GitBranch, ContactRound, ExternalLink, Copy, Check, Briefcase, GraduationCap, Target, Globe, Layers, Rocket, Heart, Quote, CheckCircle2 } from 'lucide-react'
import { Reveal } from './UI'
import { useLanguage } from '../i18n/LanguageContext'
import { abdurahim, abdurahimContacts } from '../data/abdurahim'
import './AbdurahimResume.css'

const skillIcons = [Layout, Layers, Server, Database, Wrench, BrainCircuit]
const contactIcons = { phone: Phone, telegram: Send, instagram: Camera, email: Mail, github: GitBranch, linkedin: ContactRound }
const contactNames = { telegram: 'Telegram', instagram: 'Instagram', email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' }
const contacts = Object.entries(abdurahimContacts).filter(([, value]) => value?.url)

function Heading({ Icon, children, subtitle }) {
  return <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Icon size={20} aria-hidden="true" /></div><div><h2 className="text-xl sm:text-2xl font-bold uppercase">{children}</h2>{subtitle && <p className="text-sm text-base-content/70 mt-1">{subtitle}</p>}</div></div>
}
function Section({ Icon, title, subtitle, children, className = '', id }) {
  return <Reveal as="section" className={`profile-card-glow p-6 sm:p-8 ${className}`}><div id={id} className="ar-anchor" /><Heading Icon={Icon} subtitle={subtitle}>{title}</Heading>{children}</Reveal>
}
function BulletList({ items }) {
  return <ul className="space-y-3">{items.map(item => <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-base-content/85"><CheckCircle2 size={16} aria-hidden="true" className="text-primary shrink-0 mt-1" /><span>{item}</span></li>)}</ul>
}
function ContactLink({ kind, contact, phoneLabel }) {
  const Icon = contactIcons[kind]
  return <a href={contact.url} {...(contact.url.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="ar-contact rounded-2xl p-5 bg-base-200/50 border border-base-content/10 hover:border-primary/40 flex items-center gap-3 transition-colors"><Icon size={23} aria-hidden="true" className="text-primary shrink-0" /><span className="min-w-0 flex-1"><strong className="block text-sm">{kind === 'phone' ? phoneLabel : contactNames[kind]}</strong><span className="block text-sm text-base-content/75 mt-1 break-words">{contact.label}</span></span><ExternalLink size={15} aria-hidden="true" className="text-primary shrink-0" /></a>
}

function ProjectLogo({ project }) {
  const [failed, setFailed] = useState(false)

  return (
    <span className="w-14 h-14 shrink-0 rounded-xl bg-base-100 border border-base-content/10 grid place-items-center overflow-hidden text-primary font-bold" aria-hidden="true">
      {failed ? project.initials : (
        <img src={project.logo} alt="" width="56" height="56" className="w-full h-full object-contain p-2" loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  )
}

export default function AbdurahimResume() {
  const { t } = useLanguage()
  const copy = t('abdurahim')
  const [photoFailed, setPhotoFailed] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copyEmail() {
    try { await navigator.clipboard.writeText(abdurahimContacts.email.label); setCopyStatus('copied') }
    catch { setCopyStatus('copyError') }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopyStatus(''), 4000)
  }

  return <div className="abdurahim-resume space-y-10">
    <Reveal className="profile-card-glow p-6 sm:p-8 md:p-10">
      <header className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
        <div className="relative shrink-0 profile-avatar-container"><div className="profile-avatar-glow w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48">{photoFailed ? <div className="ar-initials">AS</div> : <img src={abdurahim.avatar} alt={abdurahim.name} width="192" height="192" className="profile-avatar-img ar-photo" onError={() => setPhotoFailed(true)} fetchPriority="high" />}</div></div>
        <div className="flex-1 min-w-0 text-center lg:text-left space-y-4">
          <div><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-2"><Sparkles size={14} aria-hidden="true" />SoftCode_dev · {copy.resume}</div><h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase">{abdurahim.name}</h1><p className="text-lg sm:text-xl font-medium text-primary mt-2 flex items-center justify-center lg:justify-start gap-2"><Layout size={20} aria-hidden="true" className="shrink-0" /><span>{abdurahim.role}</span></p></div>
          <p className="text-sm text-base-content/75 leading-relaxed">{copy.disciplines}</p>
          <p className="flex items-center justify-center gap-2 text-sm text-base-content/80 lg:justify-start">
            <MapPin size={16} aria-hidden="true" className="shrink-0 text-primary" />
            {copy.country}
          </p>
          <ul className="grid grid-cols-1 gap-2 text-left text-sm sm:grid-cols-2">
            {['phone', 'email', 'telegram', 'instagram'].map(kind => {
              const contact = abdurahimContacts[kind]
              const Icon = contactIcons[kind]
              const opensNewTab = contact.url.startsWith('https://')

              return (
                <li key={kind} className="min-w-0">
                  <a
                    href={contact.url}
                    target={opensNewTab ? '_blank' : undefined}
                    rel={opensNewTab ? 'noopener noreferrer' : undefined}
                    className="flex h-full items-center gap-3 rounded-xl border border-base-content/10 bg-base-200/50 px-3 py-2 hover:border-primary/40 hover:text-primary"
                  >
                    <Icon size={18} aria-hidden="true" className="shrink-0 text-primary" />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold">{kind === 'phone' ? copy.phone : contactNames[kind]}</span>
                      <span className="block break-words">{contact.label}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2"><a href="#abdurahim-projects" className="btn btn-primary gap-2 shadow-lg shadow-primary/20"><Globe size={16} aria-hidden="true" />{copy.projectsCta}</a><a href="#abdurahim-contact" className="btn btn-outline btn-primary gap-2"><Send size={16} aria-hidden="true" />{copy.contactCta}</a></div>
        </div>
      </header>
    </Reveal>
    <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {copy.highlights.map(([value, label]) => <div key={label} className="profile-card-glow p-4 text-center"><p className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">{value}</p><p className="text-sm text-base-content/75">{label}</p></div>)}
    </Reveal>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Section Icon={Sparkles} title={copy.aboutTitle}><div className="space-y-4 text-base-content/85 leading-relaxed text-sm sm:text-base">{copy.about.map(p => <p key={p}>{p}</p>)}</div></Section>
      <Section Icon={Target} title={copy.goalsTitle}><BulletList items={copy.goals} /></Section>
    </div>
    <Section Icon={Layers} title={copy.skillsTitle} subtitle={copy.skillsIntro}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{abdurahim.skills.map((skills, i) => { const Icon = skillIcons[i]; return <div key={copy.categories[i]} className="rounded-xl p-5 bg-base-200/50 border border-base-content/5 space-y-3"><h3 className="font-semibold flex items-center gap-2.5"><Icon size={18} aria-hidden="true" className="text-primary shrink-0" />{copy.categories[i]}</h3><div className="flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="tech-chip">{skill}</span>)}</div></div> })}</div>
    </Section>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Section Icon={Briefcase} title={copy.experienceTitle}><div className="space-y-8">{copy.activities.map((activity, i) => <article key={abdurahim.projects[i].name} className="relative pl-6 border-l-2 border-primary/40 timeline-dot"><h3 className="text-lg font-bold">{abdurahim.projects[i].name}</h3><p className="text-sm font-semibold text-primary mt-1">{abdurahim.role}</p><p className="text-sm text-base-content/80 leading-relaxed my-4">{activity.intro}</p><ul className="space-y-2.5">{activity.duties.map((duty, n) => <li key={duty} className="flex items-start gap-3 p-3 rounded-xl bg-base-200/40 border border-base-content/5"><span className="flex items-center justify-center w-6 h-6 rounded-lg bg-primary/10 text-primary font-bold text-xs shrink-0" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span><span className="text-sm text-base-content/85 leading-relaxed">{duty}</span></li>)}</ul></article>)}</div></Section>
      <div className="space-y-6 min-w-0"><Section Icon={GraduationCap} title={copy.educationTitle}><div className="relative pl-6 border-l-2 border-primary/40 timeline-dot"><h3 className="text-lg font-bold mb-3">Mars IT School</h3>{copy.education.map(p => <p key={p} className="text-sm text-base-content/85 leading-relaxed mt-3">{p}</p>)}</div></Section><Section Icon={Heart} title={copy.interestsTitle}><div className="flex flex-wrap gap-2">{copy.interests.map(interest => <span key={interest} className="tech-chip">{interest}</span>)}</div></Section></div>
    </div>
    <Section Icon={Globe} title={copy.projectsTitle} id="abdurahim-projects"><div className="grid grid-cols-1 md:grid-cols-2 gap-6">{abdurahim.projects.map((project, i) => <article key={project.name} className="rounded-2xl p-6 bg-base-200/50 border border-base-content/10 flex flex-col justify-between hover:border-primary/40 transition-colors"><div><div className="flex items-center gap-3"><ProjectLogo project={project} /><h3 className="text-lg font-bold">{project.name}</h3></div><p className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mt-3">{abdurahim.role}</p>{copy.projectDescriptions[i] && <p className="text-sm text-base-content/80 leading-relaxed mt-4">{copy.projectDescriptions[i]}</p>}</div><div className="pt-5 mt-4 border-t border-base-content/10">{project.url.startsWith('https://') ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-outline w-full gap-2">{copy.openProject}<ExternalLink size={15} aria-hidden="true" /></a> : <Link to={project.url} className="btn btn-primary btn-outline w-full gap-2">{copy.openProject}<Globe size={15} aria-hidden="true" /></Link>}</div></article>)}</div></Section>
    <Section Icon={Rocket} title={copy.businessTitle}><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{copy.businessSkills.map((skill, i) => <div key={skill} className="rounded-2xl p-5 bg-base-200/50 border border-base-content/10 hover:border-primary/40 transition-colors"><CheckCircle2 size={22} aria-hidden="true" className="text-primary mb-3" /><h3 className="font-semibold leading-relaxed">{skill}</h3>{skill !== abdurahim.entrepreneurial[i] && <p className="text-xs text-base-content/70 leading-relaxed mt-2">{abdurahim.entrepreneurial[i]}</p>}</div>)}</div></Section>
    <Reveal as="section" className="profile-card-glow p-6 sm:p-8 text-center"><Quote size={28} aria-hidden="true" className="mx-auto text-primary mb-4" /><h2 className="text-sm uppercase tracking-wider text-primary mb-3">{copy.mottoTitle}</h2><blockquote className="text-xl sm:text-2xl font-semibold leading-relaxed">“{copy.motto}”</blockquote></Reveal>
    <Section Icon={Send} title={copy.contactTitle} id="abdurahim-contact"><p className="text-base-content/75 mb-6 leading-relaxed">{copy.contactIntro}</p><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{contacts.map(([kind, contact]) => <ContactLink key={kind} kind={kind} contact={contact} phoneLabel={copy.phone} />)}</div><div className="mt-5 flex flex-wrap items-center gap-3"><button type="button" onClick={copyEmail} className="btn btn-outline gap-2">{copyStatus === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copy.copy}</button><span role="status" aria-live="polite" className="text-sm text-base-content/80">{copyStatus && copy[copyStatus]}</span></div></Section>
  </div>
}
