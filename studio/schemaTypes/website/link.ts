import {defineField, defineType} from 'sanity'

type LinkValue = {kind?: string; path?: string; url?: string}

// Where a shortcut points: a page on this site, or another website. The site reads it in
// personal_site/site/icons.js.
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
          {title: 'A page on this site', value: 'path'},
          {title: 'Another website', value: 'url'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'path',
    }),
    defineField({
      name: 'path',
      title: 'Page address',
      type: 'string',
      description: 'The part after msbivens.com, starting with /. For example / (home), /lists or /one-for-all.',
      hidden: ({parent}) => (parent as LinkValue | undefined)?.kind === 'url',
      validation: (rule) =>
        rule.custom((value, context) => {
          if ((context.parent as LinkValue | undefined)?.kind === 'url') return true
          if (!value) return 'Fill in the page address.'
          if (!value.startsWith('/')) return 'Start with /, e.g. /lists.'
          if (/\s/.test(value)) return "Addresses can't contain spaces."
          return true
        }),
    }),
    defineField({
      name: 'url',
      title: 'Website address',
      type: 'url',
      description: 'The full address, e.g. https://purpleelephant.tv/',
      hidden: ({parent}) => (parent as LinkValue | undefined)?.kind !== 'url',
      validation: (rule) =>
        rule.uri({scheme: ['http', 'https', 'mailto']}).custom((value, context) =>
          (context.parent as LinkValue | undefined)?.kind === 'url' && !value ? 'Fill in the website address.' : true,
        ),
    }),
  ],
})

/** A short description of a link, for list previews. */
export const describeLink = (link?: LinkValue) =>
  link?.kind === 'url' ? link.url?.replace(/^https?:\/\//, '') : link?.path
