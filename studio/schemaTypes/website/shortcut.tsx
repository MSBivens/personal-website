import {defineField, defineType} from 'sanity'
import {hasIcon, iconMedia} from './icon'
import {describeLink} from './link'

// A link with a name and an icon, like PEP.LNK. Put it on the Desktop, in the Start Menu,
// or both; editing it here changes it everywhere it's used.
export const shortcut = defineType({
  name: 'shortcut',
  title: 'Shortcut',
  type: 'document',
  fieldsets: [{name: 'options', title: 'More options', options: {collapsible: true, collapsed: true}}],
  fields: [
    defineField({
      name: 'label',
      title: 'Name',
      type: 'string',
      description: 'Shown under the icon, e.g. "PEP.LNK" or "lists.txt".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'siteIcon',
      validation: (rule) => rule.custom(hasIcon),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'siteLink',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'arrow',
      title: 'Shortcut arrow on the icon',
      type: 'string',
      fieldset: 'options',
      options: {
        list: [
          {title: 'Only for other websites', value: 'auto'},
          {title: 'Always', value: 'show'},
          {title: 'Never', value: 'hide'},
        ],
        layout: 'radio',
      },
      initialValue: 'auto',
    }),
    defineField({
      name: 'newTab',
      title: 'Open in a new tab',
      type: 'string',
      fieldset: 'options',
      options: {
        list: [
          {title: 'Only for other websites', value: 'auto'},
          {title: 'Always', value: 'yes'},
          {title: 'Never', value: 'no'},
        ],
        layout: 'radio',
      },
      initialValue: 'auto',
    }),
  ],
  orderings: [{title: 'Name', name: 'label', by: [{field: 'label', direction: 'asc'}]}],
  preview: {
    select: {label: 'label', preset: 'icon.preset', upload: 'icon.upload', link: 'link', pageSlug: 'link.page.slug.current'},
    prepare: ({label, preset, upload, link, pageSlug}) => ({
      title: label,
      subtitle: describeLink(link, pageSlug),
      media: iconMedia(preset, upload),
    }),
  },
})
