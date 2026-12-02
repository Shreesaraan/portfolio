# Shree — Data Engineer Portfolio

This page3 build uses the page1 home, header, footer, theme toggle, project card style, and contact section. It adds page2's oversized SHREE hero word, moving marquee, section layouts, and embeds the interactive crypto diagram in its project card.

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

Start the frontend:

```powershell
cd D:\Shree\Portfolio\page3\frontend
yarn install
yarn start
```

Open [http://localhost:3000](http://localhost:3000). Restart the frontend after adding or changing the access key.

## Edit details

Update `frontend/src/config/site.js` for contact, resume, certification, and repository links. Empty values remain placeholders. Project copy lives in `frontend/src/components/site/Projects.jsx`; the interactive crypto architecture lives in `frontend/src/content.js`.
