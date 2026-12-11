import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AbdurahimResume from '../components/AbdurahimResume'
import AbdumalikResume from '../components/AbdumalikResume'
import BegzodResume from '../components/BegzodResume'
import OdiljonResume from '../components/OdiljonResume'
import { membersById } from '../data/team'
import { useLanguage } from '../i18n/LanguageContext'

const resumes = {
  'abdurahim-salimov': AbdurahimResume,
  abdumalik: AbdumalikResume,
  begzod: BegzodResume,
  odiljon: OdiljonResume,
}

function Profile() {
  const { id } = useParams()
  const { t } = useLanguage()
  const memberKey = id ? id.toLowerCase() : ''
  const member = Object.hasOwn(membersById, memberKey) ? membersById[memberKey] : null
  const Resume = member ? resumes[member.id] : null

  if (!member || !Resume) {
    return (
      <div className="page-shell site-container text-center py-20">
        <h1 className="text-3xl font-bold mb-4">{t('profile.notFound')}</h1>
        <Link to="/jamoa" className="btn btn-primary">
          <ArrowLeft size={18} /> {t('profile.backToTeam')}
        </Link>
      </div>
    )
  }

  return (
    <div className="page-shell profile-page">
      <div className="site-container max-w-5xl">
        {/* Back button */}
        <div className="mb-6">
          <Link to="/jamoa" className="btn btn-ghost btn-sm gap-2">
            <ArrowLeft size={18} /> {t('profile.backToTeam')}
          </Link>
        </div>

        <Resume />
      </div>
    </div>
  )
}

export default Profile
