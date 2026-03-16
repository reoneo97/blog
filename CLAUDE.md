# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run develop   # start dev server at localhost:8000
npm run build     # production build to /public
npm run serve     # serve the production build locally
npm run clean     # clear Gatsby cache (.cache/ and public/)
```

There are no tests in this project. After any change to `gatsby-config.js` or `gatsby-node.js`, restart the dev server — these files are not hot-reloaded.

## Architecture

This is a **Gatsby 5 static site** for an ML engineering portfolio. Content is authored in Markdown; Gatsby compiles it to static HTML at build time.

### Content model

Two content types, distinguished by `sourceInstanceName` in `gatsby-source-filesystem`:

- `content/blog/<date-slug>/index.md` → rendered by `src/templates/blog-post.js`, mounted at `/blog/<slug>/`
- `content/projects/<name>/index.md` → rendered by `src/templates/project-detail.js`, mounted at `/projects/<name>/`

The `contentType` field (`blog` or `projects`) is injected onto every `MarkdownRemark` node in `gatsby-node.js` via `onCreateNode`. Page creation and slug generation also happen there.

**Blog post frontmatter:** `title`, `date`, `description`, `tags[]`

**Project frontmatter:** `title`, `date`, `description`, `tags[]`, `stack[]`, `github`, `demo`, `featured`

Flat `.md` files work just as well as `<folder>/index.md` — use a folder when you need to co-locate images (processed by `gatsby-remark-images`).

### Data flow

GraphQL is the only way to get content into pages. Page-level queries live at the bottom of each page/template file as `export const query = graphql\`...\``. The `previous` / `next` context passed to blog posts must include `frontmatter { title }` in the `gatsby-node.js` query or the template will throw at runtime.

### Styling

CSS Modules (`.module.css`) scoped per component/page. Global tokens (colours, fonts, spacing) are defined as CSS custom properties in `src/styles/global.css`. A `[data-theme="dark"]` selector on `:root` provides dark mode values for all the same tokens — always use `var(--color-*)` rather than hardcoded values.

Article/post body styles (headings, lists, tables, code) live in `src/styles/blog.module.css` under `.articleBody`. Both `blog-post.js` and `project-detail.js` render post HTML into a `div` with `className={styles.articleBody}`.

### Remark plugin pipeline

Configured in `gatsby-config.js` under `gatsby-transformer-remark`:
1. `gatsby-remark-images` — optimises co-located images (max 800px)
2. `gatsby-remark-prismjs` — syntax highlighting; theme imported in `gatsby-browser.js`
3. `gatsby-remark-katex` — LaTeX rendering; KaTeX CSS imported in `gatsby-browser.js`

Raw HTML (e.g. `<iframe>`) in Markdown is passed through as-is by the remark transformer, so notebook embeds via nbviewer/Binder iframes work without extra plugins.
