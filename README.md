# Raina Shakir - Portfolio

A free, responsive student portfolio for Raina Shakir, BS Electrical Engineering student at PIEAS.

## Files
- `index.html` - portfolio content (includes a Content Security Policy)
- `style.css` - design, dark mode, animations, responsive layout
- `script.js` - theme toggle, mobile nav, scroll progress, reveal animations, active nav link
- `_headers` - security headers (used by Cloudflare Pages / Netlify; ignored by GitHub Pages)
- `.gitignore` - keeps junk and secrets out of the repo

## Free deployment with GitHub Pages

1. Create a **public** repository named `YOUR-USERNAME.github.io`.
2. Upload every file in this folder (including `.gitignore` and `_headers`).
3. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io`.
5. Tick **Enforce HTTPS** under Pages.

## Optional: Cloudflare Pages (adds real security headers)

1. Push this folder to a GitHub repository.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, and connect the repository.
3. Leave the build command empty and set the output directory to `/`.
4. The `_headers` file is applied automatically.

## Security checklist

- Turn on two-factor authentication on GitHub (passkey or authenticator app, not SMS) and save the recovery codes.
- Use a long, unique password from a password manager, and secure your email account the same way.
- Protect the `main` branch: Settings → Branches (or Rules), require pull requests and block force pushes.
- Do not add collaborators you don't fully trust.
- Never commit passwords, API keys, or tokens.
- If you buy a custom domain, enable 2FA at the registrar and turn on auto-renew.

Before publishing, update any project links and add your actual project images and repositories.
