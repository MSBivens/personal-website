import {defineField, defineType} from 'sanity'

// One record (ID `siteSettings`) for site-wide settings and the wording of the built-in pages
// (home, 404, Shut Down). Opened from Website → Site Settings. The site reads it in
// personal_site/site/chrome.js; an empty field keeps the wording written into the page's HTML.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fieldsets: [
    {name: 'home', title: 'Home page'},
    {name: 'notFound', title: '404 page (an address that doesn\'t exist)', options: {collapsible: true}},
    {name: 'shutdown', title: 'Shut Down page', options: {collapsible: true}},
  ],
  fields: [
    defineField({
      name: 'favicon',
      title: 'Browser tab icon',
      type: 'siteIcon',
      description: 'The small icon in the browser tab on every page. Leave empty for the Windows logo.',
    }),
    defineField({
      name: 'homeTitle',
      title: 'Browser tab title',
      type: 'string',
      fieldset: 'home',
      description: 'Leave empty for "Michael Bivens".',
    }),
    defineField({
      name: 'notFoundHeading',
      title: 'Error heading',
      type: 'string',
      fieldset: 'notFound',
      description: 'Leave empty for "Error 404: Resource Not Found".',
    }),
    defineField({
      name: 'notFoundMessage',
      title: 'Error message',
      type: 'text',
      rows: 2,
      fieldset: 'notFound',
      description:
        'Leave empty for "The system cannot find the file specified. Your resonance frequency is out of sync with the server."',
    }),
    defineField({
      name: 'bsodMessage',
      title: 'Blue screen message',
      type: 'text',
      rows: 2,
      fieldset: 'notFound',
      description:
        'Shown after pressing Retry five times. Leave empty for "A fatal exception 0E has occurred at 0028:C0011E36…".',
    }),
    defineField({
      name: 'shutdownMessage',
      title: 'Message',
      type: 'string',
      fieldset: 'shutdown',
      description: 'Leave empty for "It is now safe to turn off your computer."',
    }),
    defineField({
      name: 'restartText',
      title: 'Restart link',
      type: 'string',
      fieldset: 'shutdown',
      description: 'The faint link back to the desktop. Leave empty for "Click here to restart the system".',
    }),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
