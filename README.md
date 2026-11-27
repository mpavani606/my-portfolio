# Pavani Matyarasa Portfolio

A responsive, recruiter-ready HTML, CSS, and vanilla JavaScript portfolio.

## Folder structure

```text
my portfolio/
├── index.html
├── style.css
├── script.js
├── config.js
├── README.md
└── assets/
    ├── resume/
    ├── images/
    │   ├── profile.jpg
    │   ├── projects/
    │   ├── certificates/
    │   └── achievements/
```

## Images and certificates

The profile photo and the three photos requested for the portfolio are included: the Top Performer badge and the Node.js and MongoDB certificate screenshots. The full Infosys certificates are also available as PDFs; use **Open full PDF** on either certificate card.

Project screenshots are not included, so project cards use designed initials panels instead of broken image requests. A resume file was not supplied, so the page uses project and contact links in its main calls to action.

### Profile photo and contact email

- The site uses your headshot at `assets/images/profile.jpg`, your First Prize event photo, the Top Performer certificate photo, your Recognition & Appreciation badge photo, and the two Infosys certificate screenshots you selected.
- Set a real address in `personal.email` (and `emailFallback`) in `config.js`. The contact form opens the visitor's email app with the message filled in; the visitor still sends it from that app.
- For automatic form delivery, configure a form provider and set its POST endpoint as `formEndpoint`. A static HTML portfolio cannot send email by itself.
- The portfolio keeps the project-card image fallback in place until project screenshots are available.

## Edit portfolio content

Open `config.js` and update `window.PORTFOLIO_CONFIG`.

- Personal links and resume: `personal`
- Contact submission endpoint: `formEndpoint`
- Mailto fallback address: `emailFallback`
- Skill names and percentages: `skills`
- Projects, live URLs and GitHub URLs: `projects`
- Achievements and gallery: `achievements`, `achievementGallery`
- Timeline: `timeline`
- Experience: `experience`
- Certificates: `certificates`

Replace `YOUR_EMAIL_HERE` after adding the address you want messages sent to. Live URL placeholders can remain empty; live buttons are hidden automatically.

## Deploy

### GitHub Pages

1. Put this folder in a repository.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select the branch and `/ (root)`.
4. Save and wait for GitHub to publish the site.

### Netlify

Drag the folder into Netlify Drop, or connect the repository and deploy with no build command and the portfolio folder as the publish directory.

### Vercel

Import the repository in Vercel. Use no framework preset, no build command, and set the project root to this folder.
