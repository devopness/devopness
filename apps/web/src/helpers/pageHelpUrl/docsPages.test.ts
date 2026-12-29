import fs from 'fs'
import path from 'path'

import { DOCS_PAGE_PATHS } from './docsPages'

const DOCS_ROOT = path.resolve(__dirname, '../../../../../docs/docs')
const MARKDOWN_EXTENSION = /\.mdx?$/

// Mirrors the docs site's content rule (docs/source.config.ts): every Markdown
// page except README.md files and the API reference, with index.md served at
// its folder's path.
function listPublishedDocsPages(directory: string, relativeDirectory = '') {
  const pages: string[] = []

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const relativePath = path.posix.join(relativeDirectory, entry.name)

    if (entry.isDirectory()) {
      if (relativePath === 'api') continue
      pages.push(
        ...listPublishedDocsPages(
          path.join(directory, entry.name),
          relativePath
        )
      )
      continue
    }

    if (!MARKDOWN_EXTENSION.test(entry.name) || entry.name === 'README.md') {
      continue
    }

    const pagePath =
      entry.name.replace(MARKDOWN_EXTENSION, '') === 'index'
        ? relativeDirectory
        : relativePath.replace(MARKDOWN_EXTENSION, '')

    if (pagePath !== '') pages.push(pagePath)
  }

  return pages
}

describe('DOCS_PAGE_PATHS', () => {
  it('lists exactly the pages published from docs/docs', () => {
    expect([...DOCS_PAGE_PATHS].sort()).toEqual(
      listPublishedDocsPages(DOCS_ROOT).sort()
    )
  })
})
