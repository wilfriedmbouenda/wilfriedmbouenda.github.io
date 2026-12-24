# Writing and publishing an article

Everything happens on your computer first. Nothing goes online until you commit and push to `main`.

## The short version

1. `npm run new-post -- "My article title"` creates the folder and the file.
2. Write in `content/blog/<slug>/index.md`. Replace every `TODO`.
3. Put the cover and any images in `content/blog/<slug>/images/`.
4. `npm run dev` and read it at http://localhost:4321/blog/ (drafts show in dev only).
5. `npm run publish-post -- <slug>` checks the article and sets `draft: false`.
6. Commit and push to `main`. The site builds and deploys by itself.

The folder name is the article's address: `content/blog/my-article/` becomes `/blog/my-article/`. Choose it once. Renaming it later breaks links that already exist.

## Commands

| Command | What it does |
| --- | --- |
| `npm run new-post -- "Title"` | New draft from the template. |
| `npm run new-post -- "Title" --category "Architecture" --tags "MVI,Compose"` | Same, with category and tags filled in. |
| `npm run new-post -- "Title" --medium <url> --publication "ProAndroidDev"` | New draft for an article first published on Medium. Fills the `origin` block. |
| `npm run new-post -- "Title" --medium <url> --also` | Written here first and copied to Medium later. |
| `npm run publish-post -- <slug>` | Checks the article, then sets `draft: false`. |
| `npm run publish-post -- <slug> --today` | Same, and sets `pubDate` to today. |
| `npm run publish-post -- <slug> --check` | Checks only. Changes nothing. |
| `npm run publish-post -- <slug> --undo` | Back to draft. |
| `npm run publish-post -- --all --check` | Reports which drafts would pass the checks. Changes nothing. |
| `npm run publish-post -- --all` | Publishes every draft that passes, and lists the ones that are blocked and why. |
| `--decorative-covers` | With `--all` or one slug: for a cover with no `coverAlt`, writes `coverAlt: ""` so the cover counts as decorative. Write real alt text later. |

`publish-post` refuses to publish while a `TODO` is left, a description is too short, a cover has no alt text, or image and gist markers were not converted. It warns, but still publishes, when there are no tags, no cover, a very long title or an image without alt text.

## Frontmatter fields

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Under 70 characters if you can. Search results cut longer titles. |
| `description` | yes | 80 to 160 characters. It appears under the title in lists, in search results and when the article is shared. Say what the reader gets. |
| `pubDate` | yes | `2026-11-28`. Decides the order on the blog page. |
| `updatedDate` | no | Set it when you change an article in a way readers should know about. |
| `category` | yes | One only. Reuse an existing one. `new-post` lists the categories in use. |
| `tags` | no | A few specific words: `["Compose", "State", "Testing"]`. |
| `featured` | no | `true` pins the article on the homepage. |
| `draft` | yes | `true` hides it from the published site. New posts start as `true`. |
| `cover` | no | Path like `"./images/cover.jpg"`. See below. |
| `coverAlt` | with `cover` | One sentence describing the cover. |
| `note` | no | A short line shown above the article, for example: "Written in 2018, so some details may be outdated." |
| `origin` | no | Where the article was first published. See below. |
| `featuredIn` | no | Newsletters that featured it, for example `[{name: "Kotlin Weekly", issue: "#518", url: "https://..."}]`. |

## Cover images

- **Size:** 1600 × 1000 pixels (16:10). Larger is wasted, because the site makes smaller copies.
- **Format:** JPG or WebP for photos and screenshots, PNG for flat graphics. Keep the file under 300 KB.
- **Name and place:** `content/blog/<slug>/images/cover.jpg`.
- **Crop safe:** article cards crop to 16:10. Keep the important part in the middle.
- **No text baked into the image.** It becomes unreadable on a phone, and search engines can't read it.
- **Alt text:** `coverAlt` describes what is in the picture, in one sentence. It is not the title and not "cover image".
- **Rights:** only use images you made, own, or may reuse. A screenshot of your own work is fine.
- **No cover:** the site draws a calm generated shape instead. That is acceptable, but a real cover is better.

To use it, uncomment the two lines in the frontmatter:

```yaml
cover: "./images/cover.jpg"
coverAlt: "Android Studio showing a Compose preview next to the state diagram I describe"
```

## Images inside the article

```md
![What the image shows, in one sentence](./images/state-diagram.png)
```

Put the file in the article's `images/` folder. Always write alt text. If the picture is only decoration, leave the brackets empty on purpose. Screenshots of code are not accessible, so use a code block.

## Code blocks

Always name the language after the three backticks: `kotlin`, `java`, `xml`, `bash`, `json`, `yaml`, `groovy`. The colours come from the language.

## Writing rules for this site

- State only what you did, saw or measured. No invented numbers, quotes or results.
- Keep the Apress book subject out of public articles.
- Link to sources you used. Write the link text so it makes sense alone ("the Compose stability docs"), not "click here".
- First two sentences: the problem or the surprise. Don't start with background.
- Short paragraphs, headings every few paragraphs. The table of contents appears from three headings.

## An article that was first published on Medium

```yaml
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/the-article-slug-123456
  publication: "ProAndroidDev"   # leave this line out if it was on your own Medium profile
  relation: first                # "first": it was first published there. "also": written here first.
```

Steps for an old Medium article:

1. `npm run new-post -- "Title" --medium <the Medium url> --publication "Name"`
2. Paste the article text. Put each image on its own line as `![](IMG:https://...)` and each gist as `[[GIST: https://gist.github.com/...]]`.
3. `node scripts/import-assets.mjs` downloads the images into `images/` and turns the gists into code blocks.
4. `node scripts/set-covers.mjs` uses the first image as the cover.
5. Add a `note` if the article is old and the tools have changed.
6. Write the `description` yourself. The Medium subtitle is often wrong or missing.

The `origin` field also decides how the article's canonical link is set when the SEO phase is done. Always fill it in for anything that exists elsewhere.

## Publishing

```bash
npm run publish-post -- my-article --today
git checkout -b publish-my-article
git add content/blog/my-article
git commit -m "Publish: My article"
git push origin publish-my-article
```

Open a pull request and merge it into `main`. The merge starts the deploy. Check the live page a few minutes later.

To take an article down: `npm run publish-post -- my-article --undo`, commit and push to `main`.

## Good habits

- Don't paste or replace folders in Finder. It replaces instead of merging and can delete your articles. Use `git`, or `unzip -o` in the terminal.
- Commit your articles often, on a branch. Git is your backup.
- Never push unfinished work to `main`.
- Read the article on a phone-width window before publishing.

## When something is wrong

| Problem | Likely cause |
| --- | --- |
| The article doesn't show in `npm run dev` | The folder isn't directly under `content/blog/`, the file isn't named `index.md` or `index.mdx`, or the frontmatter has an error. The terminal names the field. |
| The article shows in dev but not on the live site | `draft` is still `true`, or the change was not pushed to `main`. |
| "Image not found" | The path in `cover` or in the text doesn't match a file in `images/`. Check the spelling and the extension. |
| The build fails on `description` or `category` | A required field is missing or empty. |
| Code has no colours | The language is missing after the three backticks. |
