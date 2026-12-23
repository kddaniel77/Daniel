# Portfolio of Daniel Kusi Karikari

Plain HTML, CSS and JavaScript for GitHub Pages. No paid services or backend.

## Publish

1. Unzip the download on your computer.
2. In your GitHub repository, choose **Add file → Upload files**, drag in everything *inside* the `site` folder (not the folder itself), then **Commit changes**. If a file with the same name already exists (for example `index.html` or `README.md`), it will be replaced, so check first.
3. Go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, choose `main` and `/ (root)`, and Save.
4. Wait a few minutes, then open the address shown on that page.

Leave GitHub's default Jekyll processing on. **Do not add a `.nojekyll` file**: the automatic galleries rely on it. If your repository already has one, delete it.

## Add images (no code changes)

On GitHub, open the folder, choose **Add file → Upload files**, and commit. The site updates after a few minutes.

| What | Folder |
|---|---|
| Portrait | `images/portrait/` |
| Opening background | `images/hero/` |
| Renders | `images/projects/<project>/renders/` |
| Project photographs | `images/projects/<project>/photos/` |
| Floor plans | `images/projects/<project>/floor-plans/` |
| Elevations and sections | `images/projects/<project>/elevations-sections/` |
| 3D models (exported as images) | `images/projects/<project>/3d-models/` |
| Site photographs | `images/projects/<project>/site/` |

`<project>` is one of `ilgs`, `hohoe-market`, `hostel-fiapre`, `house-kumasi`.

- **Names:** `01-front-view.jpg`, `02-ground-floor.png`. Numbers set the order within a folder, and the rest becomes the caption.
- **Card cover:** start one file name with `cover`, such as `cover-front-view.jpg`. Otherwise the first image is used.
- **Formats:** JPG, PNG or WebP. Convert iPhone HEIC photos and PDF drawings to JPG or PNG first.
- **Size:** aim for about 2000 px on the long side and under 500 KB, so pages load quickly on mobile data. Images are not compressed for you.
- **Remove:** delete the file on GitHub.

Upload only work you made or have permission to show. Client, employer and office drawings may need their consent.

## Edit text or add a project

All text is in `index.html`. For a new project, copy one `<article class="project">` block, change its `data-project` value, and upload images to `images/projects/that-value/renders/` (or any folder name above).

## Previewing on your computer

Opening `index.html` directly shows the layout with placeholders. Uploaded images appear only on the published GitHub Pages site.
