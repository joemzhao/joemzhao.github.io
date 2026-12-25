---
title: "Sample writing: Markdown formatting"
published: false
date: 2026-12-25
description: "A sample note with headings, images, tables, lists, and code."
---

This is a sample writing for testing the page layout. You can edit `_writings/sample-writing.md` to try your own content, or delete it when you no longer need it.

## Text and links

A note can be as short as a few sentences. Markdown supports **bold text**, *italic text*, and `inline code`. You can also add [a link to the Publications page]({{ '/publications.html' | relative_url }}).

Separate paragraphs with a blank line. The layout gives longer passages room to breathe while keeping the same typography as the rest of the website. Try resizing the window to see how the text wraps on a smaller screen.

### A smaller heading

Use two hash marks for a section heading and three for a subsection. The writing's title comes from the front matter at the top of the file.

> A blockquote is useful for setting a short passage apart from the surrounding text.
>
> It can contain more than one paragraph.

## Lists

An unordered list:

- A research observation worth recording.
- A question to revisit later.
- A link or reference to follow up.

An ordered list:

1. Create a Markdown file in `_writings/`.
2. Add a title, date, and optional description.
3. Write the note and preview it locally.

## An image

The image below uses the mountain photograph already included in this site's assets.

![A mountain landscape beneath a cloudy sky]({{ '/assets/img/mountains.jpg' | relative_url }})

*An optional caption can be written as an italic paragraph beneath an image.*

The corresponding Markdown is:

```markdown
{% raw %}![A mountain landscape beneath a cloudy sky]({{ '/assets/img/mountains.jpg' | relative_url }}){% endraw %}
```

## A table

Tables are useful for comparisons or brief results. These values are illustrative.

| Experiment | Setting | Score |
| :--- | :---: | ---: |
| Baseline | Small | 72.4 |
| Variant A | Medium | 76.1 |
| Variant B | Large | 78.8 |

The first column is left aligned, the middle column is centered, and the last column is right aligned.

```markdown
| Experiment | Setting | Score |
| :--- | :---: | ---: |
| Baseline | Small | 72.4 |
| Variant A | Medium | 76.1 |
| Variant B | Large | 78.8 |
```

### A wider table

On a narrow screen, this table can scroll horizontally within the article.

| Run identifier | Encoder configuration | Training configuration | Evaluation configuration |
| --- | --- | --- | --- |
| example_run_001 | encoder_configuration_small | training_configuration_default | evaluation_configuration_standard |
| example_run_002 | encoder_configuration_large | training_configuration_extended | evaluation_configuration_standard |

## A code block

Add the language after the opening three backticks to enable syntax highlighting.

```python
from statistics import mean

scores = [72.4, 76.1, 78.8]
print(f"Average score: {mean(scores):.1f}")
```

## A footnote

Footnotes can hold an aside without interrupting the main paragraph.[^example]

[^example]: This is a sample footnote. The return arrow takes you back to the reference.

---

That's the end of the sample. Use the **All writings** link below to return to the index.
