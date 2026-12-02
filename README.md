# coingecko_crypto

## Shree — Data Engineer Portfolio

This portfolio combines the home, header, footer, theme toggle, project card style, and contact section with an oversized SHREE hero word, moving marquee, section layouts, and an interactive crypto diagram inside its project card.

## Sections

- Home and moving data marquee
- About, Skills, Experience, and Credentials
- One crypto market streaming project card with its interactive architecture diagram inside
- Interests (Running, Crime novels, Anime)
- Contact

## Run locally

The contact form uses [Web3Forms](https://web3forms.com/) directly, so it does not need the FastAPI server or Gmail SMTP. Create and verify a Web3Forms access key, then add it to `frontend/.env.local`:

```powershell
Copy-Item frontend/.env.example frontend/.env.local
notepad frontend/.env.local
```

Replace the placeholder with your access key. Web3Forms documents the key as safe for browser-side use. For a production deployment, set `REACT_APP_WEB3FORMS_ACCESS_KEY` in the frontend build environment.

From the portfolio folder, install and start the frontend:

```powershell
cd D:\Shree\Portfolio\portfolio
yarn install:frontend
yarn start
```

Open [http://localhost:3000](http://localhost:3000). Restart the frontend after adding or changing the access key.

## Host on GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` builds and deploys the site whenever you push to `main`. It also sets the correct asset path for a repository-based Pages URL.

After creating the GitHub repository and pushing this folder, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Add a repository Actions variable named `REACT_APP_WEB3FORMS_ACCESS_KEY` with your Web3Forms access key under **Settings → Secrets and variables → Actions → Variables**. The access key is included in the public frontend build as required by Web3Forms. The first successful workflow run publishes the site.

## Edit details

Update `frontend/src/config/site.js` for contact, resume, certification, and repository links. Empty values remain placeholders. Project copy lives in `frontend/src/components/site/Projects.jsx`; the interactive crypto architecture lives in `frontend/src/content.js`.
