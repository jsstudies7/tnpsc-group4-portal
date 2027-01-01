# TNPSC Group 4 Study Portal

A beginner-friendly, responsive static website built with HTML, CSS and vanilla JavaScript.

## Files

- `index.html` — website structure and sample content
- `styles.css` — layout, colours, responsive styles
- `script.js` — Tamil/English toggle, topic search and interactive sample quiz

## Run on your computer

1. Download and extract the ZIP file.
2. Open the extracted folder.
3. Double-click `index.html` to open it in a browser.

No installation or build command is required. An internet connection is only needed to load the optional Google Fonts; the website itself works without them.

## Publish free using GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `tnpsc-group4-study-portal`.
2. Keep the repository initialisation options optional; create the repository.
3. In the repository, choose **Add file → Upload files**.
4. Upload `index.html`, `styles.css`, and `script.js` (or upload the extracted project files). Make sure `index.html` is in the repository's top/root folder, not inside another folder.
5. Click **Commit changes**.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, select **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait for GitHub Pages to publish. Your site address will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/tnpsc-group4-study-portal/`

GitHub's menu labels may change slightly over time. The Pages settings page displays the published URL when deployment is complete.

## Customise before publishing

- In `index.html`, replace `your-email@example.com` with your real contact email.
- Replace the sample topic descriptions with your own checked notes, PDF links and lessons.
- Add only content you have permission to publish. Check facts and update current-affairs content regularly.
- The quiz currently contains five demonstration questions. Add more question objects to the `questions` array in `script.js`. The `answer` value is zero-based: `0` is the first option, `1` the second, and so on.
- This is a static front-end site. A contact form, student login, database, admin panel and automatic PDF upload system would require a separate backend or third-party service.
