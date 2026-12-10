import {defineField, defineType} from 'sanity'

type LinkValue = {kind?: string; path?: string; url?: string; page?: {_ref?: string}}

const kindOf = (parent: unknown) => (parent as LinkValue | undefined)?.kind

// Where a shortcut, button or text link points: one of the Pages made in Studio, another
// address on this site, or another website. The site reads it in personal_site/site/icons.js.
export const siteLink = defineType({
  name: 'siteLink',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'kind',
      title: 'Goes to',
      type: 'string',
      options: {
        list: [
          {title: 'One of your pages', value: 'page'},
          {title: 'Another address on this site', value: 'path'},
          {title: 'Another website', value: 'url'},
        ],
        layout: 'radio',
      },
      initialValue: 'page',
    }),
    defineField({
      name: 'page',
      title: 'Page',
      type: 'reference',
      to: [{type: 'page'}],
      description: 'Follows the page if you change its address.',
      hidden: ({parent}) => kindOf(parent) !== 'page',
      validation: (rule) =>
        rule.custom((value, context) =>
          kindOf(context.parent) === 'page' && !value ? 'Pick a page.' : true,
        ),
    }),
    defineField({
      name: 'path',
      title: 'Address',
      type: 'string',
      description:
        "The part after msbivens.com, starting with /. For addresses that aren't Pages here: / (home), /one-for-all, /shutdown, /404.",
      hidden: ({parent}) => kindOf(parent) !== 'path',
      validation: (rule) =>
        rule.custom((value, context) => {
          if (kindOf(context.parent) !== 'path') return true
          if (!value) return 'Fill in the address.'
          if (!value.startsWith('/')) return 'Start with /, e.g. /one-for-all.'
          if (/\s/.test(value)) return "Addresses can't contain spaces."
          return true
        }),
    }),
    defineField({
      name: 'url',
      title: 'Website address',
      type: 'url',
      description: 'The full address, e.g. https://purpleelephant.tv/',
      hidden: ({parent}) => kindOf(parent) !== 'url',
      validation: (rule) =>
        rule.uri({scheme: ['http', 'https', 'mailto']}).custom((value, context) =>
          kindOf(context.parent) === 'url' && !value ? 'Fill in the website address.' : true,
        ),
    }),
  ],
})

/** A short description of a link, for list previews. `pageSlug` is the page's address, if selected. */
export const describeLink = (link?: LinkValue, pageSlug?: string) => {
  if (link?.kind === 'url') return link.url?.replace(/^https?:\/\//, '')
  if (link?.kind === 'page') return pageSlug ? `/${pageSlug}` : 'Page'
  return link?.path
}
