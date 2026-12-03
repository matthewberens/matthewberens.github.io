<<<<<<< HEAD
# Matthew Berens research website

A starting website with separate Markdown pages and a shared design. This is a draft: review all wording and add verified contact information, affiliations, publications, photos, and links before publishing.

## Edit your pages

Each page is a Markdown file in the main folder: `index.md`, `research.md`, `publications.md`, `teaching.md`, `people.md`, and `contact.md`. On GitHub, click a file, choose the pencil icon, make edits, and commit your changes. The text between the two `---` lines at the top controls the page title, large heading and introduction. Keep those lines in place. Standard Markdown works below them: `## Heading`, `**bold**`, `- list`, and `[link text](https://example.com)`.

The homepage research cards use a small amount of HTML around Markdown. Edit the words inside the card; keep the `<div>` lines. The site's colors and layout are in `assets/css/style.css`. The navigation and footer are in `_layouts/default.html`. Put photos in `assets/images/` and add one to a page using `![Description of image](/assets/images/photo.jpg)` on a user site. For a project site, use a relative link or Jekyll's `relative_url` filter.

## Publish on GitHub Pages

1. Create a GitHub repository called `YOURUSERNAME.github.io` for a site at `https://YOURUSERNAME.github.io/`. Upload the *contents* of this folder to the root of the repository, including the hidden `.github` folder. If you create a repository with another name, it will normally publish under `https://YOURUSERNAME.github.io/REPOSITORY/`.
2. In the repository, go to **Settings → Pages**, then under **Build and deployment**, choose **GitHub Actions**.
3. In **Actions**, run the "Build and deploy website" workflow if it has not already run. After it succeeds, Pages will show your URL. Future commits to `main` trigger a rebuild.
4. In `_config.yml`, set `url` to your site domain and `baseurl` to an empty string for `YOURUSERNAME.github.io`, or `/REPOSITORY` for a project site. The workflow detects the Pages base path at build time.

## Preview locally (optional)

With Ruby and Jekyll installed, run `jekyll serve` from this folder and open the address printed by Jekyll. The pages need to be processed by Jekyll; opening the Markdown files directly won't render the complete site.

## Notes

- Do not publish private student details or photos without the appropriate permission.
- The homepage, research language, teaching text, and contact information are starting points, not verified biographical claims.
- Edit the colors and visual design freely. This website uses its own stylesheet inspired by the reference site's general structure.
=======
# matthewberens.github.io
>>>>>>> a3b25164eaedcd05b94fbafc029d95d41ef21c1b
