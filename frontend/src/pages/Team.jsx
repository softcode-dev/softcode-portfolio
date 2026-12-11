import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageIntro, Reveal } from '../components/UI'
import { useLanguage } from '../i18n/LanguageContext'
import { teamMembers } from '../data/team'

function Team() {
  const { t } = useLanguage()

  return (
    <div className="page-shell team-page">
      <div className="site-container max-w-5xl">
        <PageIntro eyebrow={t('team.eyebrow')} title={t('team.title')}>
          {t('team.intro')}
        </PageIntro>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <Reveal key={member.id} className="card card-hover relative">
              {member.founder && (
                <span className="badge badge-primary absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">Founder</span>
              )}
              <div className="card-body items-center text-center">
                {/* Avatar */}
                {member.avatar ? (
                  <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full overflow-hidden ring-2 ring-primary/40 shadow-md">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className={`w-full h-full object-cover ${member.avatarClass || ''}`}
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = '/portfolio_rasm.jpg'
                      }}
                    />
                  </div>
                ) : (
                  <div className="avatar-mark mb-4 flex h-24 w-24 items-center justify-center rounded-full text-3xl font-bold">
                    {member.initials}
                  </div>
                )}
                <h2 className="card-title text-xl">{member.name}</h2>
                <p className="text-primary font-medium">{member.role}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  {member.techs.map((tech) => (
                    <span key={tech} className="badge badge-primary badge-outline badge-sm">{tech}</span>
                  ))}
                </div>
                <div className="card-actions mt-4">
                  <Link to={`/profil/${member.id}`} className="btn btn-primary btn-sm btn-outline">
                    {t('team.viewProfile')} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Team
