import { abdurahim } from './abdurahim'
import { abdumalik } from './abdumalik'
import { begzod } from './begzod'
import { odiljon } from './odiljon'

export const teamMembers = [abdurahim, odiljon, begzod, abdumalik]

export const membersById = Object.fromEntries(teamMembers.map((member) => [member.id, member]))
