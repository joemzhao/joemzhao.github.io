# Mengjie Zhao's website

A small Jekyll site, deployed to GitHub Pages by the existing workflow when `master` is pushed.

## Preview locally

```sh
bundle install
bundle exec jekyll serve
```

Open http://127.0.0.1:4000. Restart Jekyll after changing `_config.yml`.

## Edit the introduction

Edit `_includes/biography.md`. The homepage and the existing `/about.html` URL share this content.
Publication entries are stored in `_data/publications.yml`; the introductory text and academic service remain in `menu/publications.md`.

## Writings (temporarily hidden)

The writing files and layouts are kept in the repository, but the section is excluded from the generated website and navigation.

To enable Writings, remove these two entries from `exclude` in `_config.yml` and restart Jekyll:

```yaml
  - _writings
  - menu/writings.html
```

The navigation item will reappear automatically. The sample writing is marked `published: false`, so it remains a draft after enabling the section. Use `--unpublished` locally to preview it.

### Add a writing

1. Copy `docs/writing-template.md` to `_writings/your-title.md`.
2. Set `title` and `date`; `description` is optional and appears beneath the title in the compact index.
3. Write in Markdown. Remove `published: false` when ready to publish.

The filename determines the URL: `_writings/your-title.md` becomes `/writings/your-title/`.
The Writings index sorts entries by date, newest first. Unpublished files are excluded from the normal build.
To preview unpublished entries locally, use `bundle exec jekyll serve --unpublished`.

### Images and tables

Put images in `assets/img/` (subfolders are fine), then use:

```liquid
![Description of the image]({{ '/assets/img/example.jpg' | relative_url }})
```

Standard Markdown tables and fenced code blocks are supported. Wide tables and code blocks scroll horizontally on small screens.
Set `math: true` in a writing's front matter if it needs MathJax.

## Add news

Create `_posts/YYYY-MM-DD-short-title.md`:

```markdown
---
layout: post
title: "A short update"
---

Your update, with **Markdown** and [links](https://example.com).
```

The five newest updates appear in full on the homepage, so keep them short.
Older updates are collapsed under an expandable "Older news" row. This row only appears when there are more than five updates.
All updates remain available at `/news/`. Existing 2024 news is preserved.
News URLs include dates so posts with the same title do not overwrite one another.

## Optional avatar

Put your photo at `assets/img/avatar.jpg`, then set `avatar: "/assets/img/avatar.jpg"` in `_config.yml`.
Leave it empty to show the biography without a photo or empty placeholder.

## Layout

The site uses a 1,000px maximum width, with responsive margins on phones.
Shared layout styles live in `_sass/_default.scss`; News, Writings, and avatar styles are in `_sass/_home.scss`.

## Publication topics

Edit `_data/publications.yml` to add or update papers. Each entry contains `year`, `title`, `venue`, `authors`, and a `topics` list. Keep entries ordered newest first. Venue and author fields support Markdown, including bold names.

```yaml
- year: 2026
  title: "Paper title"
  venue: "Conference or journal"
  authors: "**Mengjie Zhao**, Coauthor"
  topics: [nlp, multilingual]
```

Topic IDs and displayed labels are defined in `_data/publication_topics.yml`. Use one to three topics per paper. The current IDs are `nlp`, `multimodal`, `vision`, `speech-audio`, `music`, `multilingual`, `efficient-ml`, and `agents`.

The filter row only shows topics assigned to at least one paper. Click a topic there or beside a paper to filter; select All to reset. Year headings without matching papers are hidden. The full list remains readable with JavaScript disabled.

## Files kept out of Git

`.gitignore` excludes Jekyll output and caches, local Bundler dependencies, local environment/configuration files, logs, editor files, and operating-system metadata. `Gemfile.lock`, Markdown content, images, and `.env.example` / `.env.sample` remain eligible for version control.

Git ignores only untracked files; it does not remove files already committed. Jekyll's `exclude` setting separately controls what goes into the published site.
