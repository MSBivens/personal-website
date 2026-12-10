import {defineField, defineType} from 'sanity'

// One record (ID `siteSettings`) for site-wide settings. Opened from Website → Site Settings.
// The site reads it in personal_site/site/chrome.js.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'favicon',
      title: 'Browser tab icon',
      type: 'siteIcon',
      description: 'The small icon in the browser tab on every page. Leave empty for the Windows logo.',
    }),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
