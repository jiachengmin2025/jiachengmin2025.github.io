# Jiacheng Min

[About](https://jiachengmin2025.github.io/) · [Research](https://jiachengmin2025.github.io/research/) · [Teaching](https://jiachengmin2025.github.io/teaching/) · [ACTL30004](https://jiachengmin2025.github.io/teaching/actl30004/) · [ACTL40004](https://jiachengmin2025.github.io/teaching/actl40004/)

## Editing on GitHub

Open a file below, click the pencil, edit the text and select **Commit changes** on `main`. GitHub Pages rebuilds the site automatically. Check [Actions](https://github.com/jiachengmin2025/jiachengmin2025.github.io/actions) for the result. Use **History** on a file to find an earlier version.

| Update | Edit |
| --- | --- |
| Biography | [_pages/about.md](_pages/about.md) |
| Research introduction and section order | [_pages/research.md](_pages/research.md) |
| Individual papers | [_publications/](_publications/) |
| Teaching overview, text and links | [_pages/teaching.md](_pages/teaching.md) |
| Courses and other teaching material | [_teaching/](_teaching/) |
| ACTL30004 title, term and introduction | [_teaching/actl30004.md](_teaching/actl30004.md) |
| ACTL30004 weekly notes | [_teaching/actl30004/](_teaching/actl30004/) |
| ACTL40004 title, term and introduction | [_teaching/actl40004.md](_teaching/actl40004.md) |
| ACTL40004 weekly notes | [_teaching/actl40004/](_teaching/actl40004/) |
| Navigation | [_data/navigation.yml](_data/navigation.yml) |
| Name in the header | [_config.yml](_config.yml) |

## Add teaching material

For a short announcement or a link, type ordinary Markdown below the second `---` in [_pages/teaching.md](_pages/teaching.md).

For a separate page, open [_teaching/](_teaching/) and select **Add file → Create new file**. Name the file, for example, `tutorial-resources.md`. Copy this example and replace the title and body. The page appears on Teaching automatically. A smaller `order` places it higher in the list.

```markdown
---
title: "Tutorial resources"
order: 2
---

Write the material here. Use ## for a heading or [a link](https://example.org/).
```

For a course, copy [the ACTL30004 file](_teaching/actl30004.md) to a new file in `_teaching/`, change the course code, title, term and order, then add any introduction below the second `---`. A course works with or without weekly notes.

To add a note, create a file in the course folder, using a two-digit week number in its name. Follow the [Week 2 example](_teaching/actl30004/week-02.md). Match `course` to the course code, enter the original title, and set `weeks` to e.g. `[2]` or `[6, 7]`. The website uses `weeks` for titles such as `Week 2 Notes` or `Week 6 & 7 Notes`. The original title remains searchable. Headings and previous/next links are built from the notes. Use the backticks shown here to protect LaTeX in Markdown.

```markdown
## Section title

An inline expression `$x_i$` and a displayed equation follow.

`$$\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$$`
```

## Add a paper

Create one Markdown file per paper in [_publications/](_publications/). Copy an existing [publication](_publications/2026-mortality-forecasting.md) or [working paper](_publications/2026-life-insurance-portfolios.md). Edit the values between the two `---` lines. Keep titles in quotes and use the year as a number. Optional fields can be removed.

Set `pubtype` to `publication` or `workingpaper` to move the paper between sections. Papers appear in descending year order. Use links to article pages or repositories. For another section, add the same new `pubtype` to [_pages/research.md](_pages/research.md).

## Publishing

Everything committed to this repository is public. Keep private drafts and original Overleaf projects separate. The web versions of the notes are edited here independently. Changes in Overleaf do not overwrite them.

GitHub Pages uses Jekyll with the root of `main` as its publishing source. The homepage is generated from `_pages/about.md`. Do not upload a separate `index.html`. Templates are in `_layouts` and `_includes`. Local fonts and KaTeX are distributed with their licence notices in `assets`.
