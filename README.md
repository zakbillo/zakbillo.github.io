# Zakari L. Billo

Personal website for [zakaribillo.com](https://zakaribillo.com). Both HTML pages are ready to serve. The photo, fonts, CV and graph are included locally.

## Updating the site

- Edit the bio and dated news items in `index.Rmd`. The existing entries illustrate how to add a talk or position. Use a unique ID on each news item so you can link to it.
- Edit `_layout.html` for the navigation, contact links and footer. Edit `styles.css` for the page layout and colors.
- Search entries and the original particles.js network settings are in `assets/site.js`. If you change a faculty link or add a news item, update the corresponding search entry.
- Replace `experience/Billo_Zakari_CV.pdf` with a new PDF of the same name to keep existing CV links working. The PDF is public once you publish the site.
- To rebuild the HTML after editing the R Markdown or template files, open `zakbillo.github.io.Rproj` in RStudio. With the rmarkdown package installed, select Build Website or run `rmarkdown::render_site()` from the project directory. The generated `site_libs` folder is optional for this template.

## Using the site

Press ⌘ K on Mac or Ctrl K on Windows and Linux to search. Use the arrow keys and Enter to choose a result. Type “background” to pause or resume the graph. Visitors who prefer reduced motion see a still graph by default. The moon or sun button switches between light and dark mode.

## Publishing with GitHub Desktop

Keep this folder intact, including its hidden `.git` directory. The project tracks `main` on [GitHub](https://github.com/zakbillo/zakbillo.github.io).

1. In GitHub Desktop, choose **File → Add Local Repository** and select the folder containing `zakbillo.github.io.Rproj`.
2. Check that the current branch is `main`. Review the changes, enter a summary and commit to `main`.
3. Click **Push origin**. If GitHub Desktop reports new remote commits, review those changes before continuing.

Open the RStudio project from this same folder for future edits. Keep working in that project and commit both the source and rendered pages. If Netlify deploys from this branch, check the [project’s deploy history](https://app.netlify.com/projects/zakaribillo/deploys) after pushing.

## Credits

The original graph uses [particles.js 2.0.0](https://github.com/VincentGarreau/particles.js) by Vincent Garreau. The MIT license is included in `assets/particles.min.js`. The Inter font license is in `assets/fonts/inter-OFL.txt`.
