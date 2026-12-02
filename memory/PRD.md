# Shree portfolio — merged page specification

## Audience and purpose

A responsive portfolio for Shreesaraan Devarajan, known as Shree, for data engineering recruiters, hiring managers, and peers.

## Page structure

- Page1 hero and header, with page2's oversized SHREE background word.
- Keep the moving marquee and place the horizontally scrollable interactive crypto diagram inside the crypto project card, replacing its static figure.
- Use page2's section layouts for About, Skills, Experience, and Credentials.
- Keep the page1 project card treatment with only the crypto market streaming pipeline.
- Place Interests after Projects and before Contact.
- Keep the page1 contact section, footer, and theme toggle.

## Content integrity

- Use Shree as the public name throughout the app and metadata.
- Keep missing links, dates, resume, and credential details editable in `frontend/src/config/site.js`.
- Keep Gold and Databricks SQL labeled as planned in the pipeline diagram.
- Avoid unverified claims, metrics, and contact details.

## Architecture

React single-page app with Framer Motion and Lenis. The contact form posts to FastAPI, which sends email using server-side Gmail SMTP credentials. MongoDB message archiving is optional.
