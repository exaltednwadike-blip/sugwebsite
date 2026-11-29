import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { isEditorOrAbove } from '../access/roles'
import { MEMO_FILE_TYPES } from '../lib/memoFiles'

export const Memos: CollectionConfig<'memos'> = {
  slug: 'memos',
  access: {
    create: isEditorOrAbove,
    delete: isEditorOrAbove,
    read: () => ({
      _status: {
        equals: 'published',
      },
    }),
    update: isEditorOrAbove,
  },
  admin: {
    defaultColumns: ['refNumber', 'title', 'issuedDate', '_status'],
    group: 'SUG',
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'refNumber',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField(),
    {
      name: 'summary',
      type: 'textarea',
    },
    {
      // Field keeps the name "pdf" so existing memos and the database stay as they are.
      name: 'pdf',
      label: 'Memo file',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Upload the memo as a PDF or as a photo/scan (JPG, PNG or WebP).',
      },
      filterOptions: {
        mimeType: {
          in: Object.keys(MEMO_FILE_TYPES),
        },
      },
    },
    {
      name: 'issuedBy',
      type: 'text',
    },
    {
      name: 'issuedDate',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
    },
  ],
  versions: {
    drafts: true,
  },
}
