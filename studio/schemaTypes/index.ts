import {campaign} from './campaign'
import {connection} from './connection'
import {location} from './location'
import {partyMember} from './partyMember'
import {pin} from './pin'
import {pinStatus} from './pinStatus'
import {pinType} from './pinType'
import {rank} from './rank'
import {relationshipType} from './relationshipType'
import {websiteTypes} from './website'

export const schemaTypes = [
  pin,
  location,
  partyMember,
  pinType,
  pinStatus,
  rank,
  relationshipType,
  connection,
  campaign,
  ...websiteTypes,
]
