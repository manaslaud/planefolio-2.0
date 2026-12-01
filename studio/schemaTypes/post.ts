import {defineArrayMember, defineField, defineType} from 'sanity'

// Fields match the GROQ queries in ../../src/sanity.js — keep them in sync.
export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 3,
      description: 'Shown on the blog list card.',
      validation: (r) => r.max(240),
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 2', value: 'h2'},
            {title: 'Heading 3', value: 'h3'},
            {title: 'Heading 4', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Strong', value: 'strong'},
              {title: 'Emphasis', value: 'em'},
              {title: 'Underline', value: 'underline'},
              {title: 'Strike', value: 'strike-through'},
              {title: 'Code', value: 'code'},
              {title: 'Highlight', value: 'highlight'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    validation: (r) =>
                      r.required().uri({scheme: ['http', 'https', 'mailto'], allowRelative: true}),
                  }),
                ],
              }),
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          fields: [
            defineField({name: 'alt', type: 'string', title: 'Alt text'}),
            defineField({name: 'caption', type: 'string'}),
          ],
        }),
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'object',
          fields: [
            defineField({
              name: 'file',
              type: 'file',
              options: {accept: 'video/*'},
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'alt',
              type: 'string',
              title: 'Description',
              description: 'What the clip shows, for screen readers.',
            }),
            defineField({name: 'caption', type: 'string'}),
          ],
          preview: {select: {title: 'caption', subtitle: 'alt'}},
        }),
        defineArrayMember({
          name: 'codeBlock',
          title: 'Code',
          type: 'object',
          fields: [
            defineField({name: 'filename', type: 'string'}),
            defineField({
              name: 'language',
              type: 'string',
              // Must match the languages registered in ../../src/components/RichText.jsx
              options: {
                list: [
                  'bash',
                  'css',
                  'html',
                  'javascript',
                  'json',
                  'jsx',
                  'python',
                  'rust',
                  'sql',
                  'tsx',
                  'typescript',
                  'yaml',
                  'text',
                ],
              },
            }),
            defineField({name: 'code', type: 'text', rows: 10, validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'filename', subtitle: 'language'}},
        }),
        defineArrayMember({
          name: 'callout',
          title: 'Callout',
          type: 'object',
          fields: [
            defineField({
              name: 'tone',
              type: 'string',
              initialValue: 'note',
              options: {list: ['note', 'tip', 'warning'], layout: 'radio', direction: 'horizontal'},
            }),
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'body',
              type: 'array',
              of: [defineArrayMember({type: 'block', styles: [], lists: []})],
              validation: (r) => r.required(),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'tone'}},
        }),
        defineArrayMember({
          name: 'table',
          title: 'Table',
          type: 'object',
          fields: [
            defineField({name: 'caption', type: 'string'}),
            defineField({
              name: 'headerRow',
              type: 'boolean',
              title: 'First row is a header',
              initialValue: true,
            }),
            defineField({
              name: 'rows',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'row',
                  type: 'object',
                  fields: [defineField({name: 'cells', type: 'array', of: [{type: 'string'}]})],
                  preview: {
                    select: {cells: 'cells'},
                    prepare: ({cells}) => ({title: (cells || []).join(' · ')}),
                  },
                }),
              ],
              validation: (r) => r.min(1),
            }),
          ],
          preview: {select: {title: 'caption'}, prepare: ({title}) => ({title: title || 'Table'})},
        }),
        defineArrayMember({
          name: 'divider',
          title: 'Divider',
          type: 'object',
          fields: [
            defineField({name: 'style', type: 'string', hidden: true, initialValue: 'line'}),
          ],
          preview: {prepare: () => ({title: '———'})},
        }),
      ],
    }),
  ],
  orderings: [
    {title: 'Newest', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {select: {title: 'title', subtitle: 'publishedAt', media: 'mainImage'}},
})
