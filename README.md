# Bandavya Devireddy | Portfolio

My data science and software engineering portfolio. React renders the page at build time, so the site works without client-side JavaScript.

## Install and run locally

Use Node.js 22 or later and npm. From the repository root, run

```sh
npm install
npm run dev
```

Open http://127.0.0.1:4173/ in a browser. Stop the server with Ctrl+C and restart it after editing the source.

## Build and verify

```sh
npm run build
node verify.js
```

The build creates a static site in `dist/`. Open `dist/index.html` to preview the site. The verification script checks links, project cards and the resume copy, then writes `responsive.html` for checking eight viewport widths. Both outputs are ignored by Git.

## Edit the site

- `content.js` contains leadership, education and contact links.
- `projects.js` contains the project cards. Edit `sections.js` for skills, roles and the campus switch.
- `build.js` contains the React components and page metadata.
- `drawing.js` generates the campus illustration.
- `public/` contains the stylesheet and the public resume PDF. Review any replacement PDF for private contact details.
- `vercel.json` specifies the build command and output directory.

The static site builds without credentials. For contact submissions, connect a private Vercel Blob store to the project with BLOB_READ_WRITE_TOKEN. Run vercel dev for the API. The static development server alone does not handle submissions. Review or delete messages in Vercel Storage under messages/. No email notifications are sent. Keep the token out of Git.
