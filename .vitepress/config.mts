import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme, type MarkdownRenderer } from 'vitepress'

// Every folder in the repo is a topic and every .md file in it is a page.
// The sidebar and the home page cards are built from the folders on disk,
// so adding a note never needs a change in this file.

const root = fileURLToPath(new URL('..', import.meta.url))
const SKIPPED_FOLDERS = new Set(['node_modules', 'public', 'dist'])
const ROOT_PAGES_NOT_IN_SIDEBAR = new Set(['index.md', 'README.md'])

/** "system-design-roadmap" -> "System Design Roadmap", "01_intro" -> "Intro" */
const pretty = (name: string) =>
  name
    .replace(/^\d+[-_. ]+/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/(^|\s)[a-z]/g, (c) => c.toUpperCase())

/** Sidebar entries for one folder: its notes first, then its subfolders. */
function entries(dir = ''): DefaultTheme.SidebarItem[] {
  const list = fs
    .readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && !SKIPPED_FOLDERS.has(e.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))

  const notes = list
    .filter((e) => e.isFile() && e.name.endsWith('.md'))
    .filter((e) => dir !== '' || !ROOT_PAGES_NOT_IN_SIDEBAR.has(e.name))
    .map((e) => e.name.slice(0, -3))
    .map((name) =>
      name === 'index'
        ? { text: 'Overview', link: `${dir}/` }
        : { text: pretty(name), link: `${dir}/${name}` }
    )

  const folders = list
    .filter((e) => e.isDirectory())
    .map((e) => ({ text: pretty(e.name), collapsed: false, items: entries(`${dir}/${e.name}`) }))
    .filter((folder) => folder.items.length > 0)

  return [...notes, ...folders]
}

const links = (items: DefaultTheme.SidebarItem[]): string[] =>
  items.flatMap((item) => (item.items ? links(item.items) : [item.link!]))

const sidebar = entries()

/** One home page card per topic folder, linking to its first note. */
const topicCards = sidebar
  .filter((item) => item.items)
  .map((topic) => {
    const notes = links(topic.items!)
    return {
      title: topic.text!,
      details: `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`,
      link: notes[0]
    }
  })

// The notes are plain Markdown, but VitePress compiles each page as a Vue
// template, where `vector<int>` is an unclosed element and `{{ x }}` is an
// expression: either one fails the build. Keep both as literal text. Tags
// that are not listed here (Vue components included) are shown as written.
const HTML_TAGS = new Set(
  (
    'a abbr audio b blockquote br caption center code col colgroup dd del details div dl dt em ' +
    'figcaption figure font h1 h2 h3 h4 h5 h6 hr i iframe img ins kbd li mark ol p picture pre q ' +
    's small source span strike strong sub summary sup table tbody td tfoot th thead tr u ul video'
  ).split(' ')
)

function keepNotesLiteral(md: MarkdownRenderer) {
  const braces = (html: string) => html.replace(/\{\{/g, '&#123;&#123;')
  const hasUnknownTag = (html: string) =>
    [...html.matchAll(/<\/?([A-Za-z][\w-]*)/g)].some((m) => !HTML_TAGS.has(m[1].toLowerCase()))
  const rules = md.renderer.rules

  for (const name of ['text', 'code_inline', 'code_block'] as const) {
    const render = rules[name]!
    rules[name] = (...args) => braces(render(...args))
  }

  for (const name of ['html_inline', 'html_block'] as const) {
    const render = rules[name]!
    rules[name] = (tokens, idx, ...rest) => {
      const html = tokens[idx].content
      if (!hasUnknownTag(html)) return braces(render(tokens, idx, ...rest))
      const text = braces(md.utils.escapeHtml(html))
      return name === 'html_block' ? `<p>${text}</p>\n` : text
    }
  }
}

export default defineConfig({
  title: 'Docs',
  description: 'Notes and documentation',
  // GitHub Pages serves this repo at https://ravinayak07.github.io/docs/,
  // so the base must equal the repo name.
  base: '/docs/',
  cleanUrls: true,
  srcExclude: ['README.md'],
  // A broken link in one note should not stop every other note from publishing.
  ignoreDeadLinks: true,

  markdown: { config: keepNotesLiteral },

  themeConfig: {
    sidebar,
    // The notes use several `#` headings per page, so the outline starts at h1.
    outline: { level: [1, 3] },
    search: { provider: 'local' }
  },

  transformPageData(page) {
    if (page.relativePath === 'index.md') {
      page.frontmatter.features = topicCards
    } else if (!page.frontmatter.title) {
      // "Go/Notes.md" -> "Go / Notes", instead of the first heading in the file.
      page.title = page.relativePath.replace(/\.md$/, '').split('/').map(pretty).join(' / ')
    }
  }
})
