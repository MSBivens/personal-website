import {defineField, defineType, type PreviewValue} from 'sanity'
import {Win95IconImage, Win95IconInput} from '../../components/Win95IconInput'

type IconValue = {preset?: string; upload?: {asset?: {_ref?: string}}}

// An icon on the website: one of the Win95 icons the site serves, or an uploaded image.
// The site reads it in personal_site/site/icons.js.
export const siteIcon = defineType({
  name: 'siteIcon',
  title: 'Icon',
  type: 'object',
  fields: [
    defineField({
      name: 'preset',
      title: 'Windows 95 icon',
      type: 'string',
      components: {input: Win95IconInput},
    }),
    defineField({
      name: 'upload',
      title: 'Or upload your own',
      type: 'image',
      description: 'Used instead of the Windows 95 icon. Square images of 32×32 or 64×64 pixels look best.',
    }),
  ],
})

/** List preview media for an icon field: the upload if there is one, else the preset. */
export function iconMedia(preset?: string, upload?: IconValue['upload']): PreviewValue['media'] {
  // An image value works as media, though the type only lists components and elements.
  if (upload?.asset?._ref) return upload as unknown as PreviewValue['media']
  return preset ? <Win95IconImage name={preset} /> : undefined
}

/** For required icon fields: a preset or an upload. */
export const hasIcon = (value: unknown) =>
  Boolean((value as IconValue | undefined)?.preset || (value as IconValue | undefined)?.upload?.asset?._ref) ||
  'Pick a Windows 95 icon or upload one.'
