# Shubham Gupta — Portfolio Website

A single-page portfolio site (HTML/CSS/JS, no build step needed) covering
Cloud/AWS, DevOps, Robotics/IoT projects, certifications, experience, and
downloadable resumes.

## Files

```
index.html      → main page (content)
style.css       → all styling (the "schematic / blueprint" theme)
script.js       → mobile menu + project filter buttons
assets/
  profile.jpg                     → your photo
  Shubham_Gupta_Cloud_Resume.pdf       → AWS/Cloud resume (downloadable)
  Shubham_Gupta_Robotics_Resume.pdf    → Robotics/Teaching resume (downloadable)
```

## How to put this online for free (GitHub Pages)

This makes your site reachable 24/7 at a public link — no need to keep
your computer on.

### 1. Create a GitHub account (if you don't have one)
Go to https://github.com and sign up.

### 2. Create a new repository
- Click **New repository**
- Name it something like `portfolio` (or `yourusername.github.io` for a
  shorter URL — see note below)
- Set it to **Public**
- Don't add a README (we already have files)

### 3. Upload these files
Easiest way (no command line needed):
- Open your new repo → click **"Add file" → "Upload files"**
- Drag in `index.html`, `style.css`, `script.js`, and the whole `assets`
  folder (keep the folder structure)
- Commit the changes

### 4. Turn on GitHub Pages
- In the repo, go to **Settings → Pages**
- Under **Build and deployment → Source**, choose **Deploy from a branch**
- Branch: `main`, folder: `/ (root)` → **Save**
- Wait 1–2 minutes — GitHub will give you a link like:
  `https://yourusername.github.io/portfolio/`

That link is now live permanently and works for any interviewer, any time.

### Optional: shorter URL
If you name the repo exactly `yourusername.github.io`, the site becomes
available directly at `https://yourusername.github.io/` (no extra path).

### Optional: custom domain
You can buy a domain (e.g. `shubhamgupta.dev`) and point it to GitHub Pages
under **Settings → Pages → Custom domain**.

## Updating content later
Every section (About, Skills, Certifications, Projects, Experience,
Education, Contact) is a clearly labeled `<section>` in `index.html`. To
add a new project/certification, copy an existing `.project-card` or
`.cert-card` block and edit the text. To swap resumes, replace the PDF
files in `assets/` and keep the same filenames (or update the links in
`index.html`).
