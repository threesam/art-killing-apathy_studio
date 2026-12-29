import assert from 'node:assert/strict'
import test from 'node:test'
import post from '../schemas/documents/post.ts'

test('undated drafts and invalid dates still have a preview', () => {
  for (const publishedAt of [undefined, null, '', 'not-a-date']) {
    assert.equal(post.preview.prepare({ publishedAt }).subtitle, 'no publishing date')
  }
})

test('a dated post keeps its local calendar date, title and image', () => {
  const media = { _type: 'featuredMedia' }
  const preview = post.preview.prepare({ title: 'Film', publishedAt: '2026-12-18T12:00:00', media })
  assert.deepEqual(preview, { title: 'Film', media, subtitle: '2026/12/18' })
})
