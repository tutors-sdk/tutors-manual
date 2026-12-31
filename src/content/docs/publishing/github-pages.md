---
title: GitHub Pages
description: Publish a Tutors Lite site from a GitHub repository.
---

GitHub Pages can host the [Tutors Lite](/publishing/tutors-lite/) version of a course, and rebuild it each time you push a change. On a free GitHub account, the repository must be public.

1. In your repository on GitHub, open **Settings**, then **Pages**. Under **Build and deployment**, set the source to **GitHub Actions**.
2. Add this file to your course:

   ```yaml title=".github/workflows/publish-tutors-lite.yaml"
   name: Publish Tutors Lite
   on:
     push:
       branches: [main]

   jobs:
     publish:
       runs-on: ubuntu-latest
       permissions:
         contents: read
         pages: write
         id-token: write
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
         - run: npx --yes tutors website
         - uses: actions/configure-pages@v5
         - uses: actions/upload-pages-artifact@v3
           with:
             path: html
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

3. If your main branch isn't called `main`, change that name in the file.
4. Commit and push.

Open the **Actions** tab to follow progress. When it finishes, the run shows the address of your site.
