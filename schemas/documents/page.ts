import { defineType } from 'sanity'
import { existingDocumentActions } from '../existingDocumentActions'

export default defineType({
  name: 'page',
  type: 'document',
  title: 'Page',
  ...existingDocumentActions,
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'content',
      type: 'array',
      title: 'Content',
      of: [
        {
          name: 'content',
          type: 'reference',
          to: [
            {
              type: 'post',
            },
          ],
        },
      ],
    },
  ],
})
