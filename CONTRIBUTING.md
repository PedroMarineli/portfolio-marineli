# Contributing

Thanks for your interest in this project! This repository is Pedro Marineli's personal portfolio website (React + Vite, deployed to GitHub Pages). Content about Pedro's career and projects is personal, but bug reports, accessibility fixes, and improvements to the site's code are welcome.

## Reporting bugs and suggesting improvements

- Use the issue templates: **Bug report** for something broken, **Feature request** for an idea.
- For security vulnerabilities, do not open a public issue — see [SECURITY.md](SECURITY.md).

## Running locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build` (production build), `npm run preview`, `npm run lint`.

If you need the contact form to work locally, copy `.env.example` to `.env` and fill in your own EmailJS values. Never commit a real `.env` file or any credentials.

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Keep changes focused; one topic per pull request.
3. Run `npm run lint` and `npm run build` before submitting.
4. Describe what changed and why in the pull request template.

Merges use squash merge, and head branches are deleted after merging.

## Code of conduct

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
