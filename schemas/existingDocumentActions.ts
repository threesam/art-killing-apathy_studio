import type { ObjectSchemaType } from 'sanity'

// Keep the existing page and settings editable without enabling creation or deletion.
export const existingDocumentActions = {
  __experimental_actions: ['update', 'publish'],
} satisfies Pick<ObjectSchemaType, '__experimental_actions'>
