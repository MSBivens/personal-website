import {blockTypes} from './blocks'
import {desktop} from './desktop'
import {siteIcon} from './icon'
import {siteLink} from './link'
import {page} from './page'
import {shortcut} from './shortcut'
import {siteSettings} from './siteSettings'
import {startMenu} from './startMenu'

// The website outside the map: pages, shortcuts, the desktop, the Start menu and site settings.
export const websiteTypes = [page, shortcut, desktop, startMenu, siteSettings, siteIcon, siteLink, ...blockTypes]
