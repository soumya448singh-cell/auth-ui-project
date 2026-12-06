# Authentication UI – Login, Signup & Forgot Password

**Author:** Soumya Singh
**Project type:** Minor Project (Internship)
**Live demo:** `https://<your-github-username>.github.io/auth-ui-project/`

A responsive, accessible authentication interface built with plain HTML5, CSS3 and JavaScript.
It has three views (**Login**, **Signup** and **Forgot Password**) with client-side validation and accessible error messages.

> This is a **frontend-only** project. There is no server or database, so no real accounts are created.
> When a form is valid, a demo confirmation message appears.

---

## Features

- Three linked views: Login (`index.html`), Signup (`signup.html`), Forgot Password (`forgot-password.html`)
- Live validation when a field loses focus, re-checked as the user types a fix
- Full validation of every field when the form is submitted, with focus moved to the first invalid field
- Show/Hide password buttons (`type="button"`, so they never submit the form)
- Password strength meter on the Signup page
- Success and error summary announced to screen readers through an `aria-live` region
- Responsive layout for desktop, tablet and mobile
- Visible keyboard focus outline and a "Skip to main content" link

## Technologies

| Technology | Use |
|---|---|
| HTML5 | Page structure, semantic forms, labels |
| CSS3 | Layout (Flexbox), responsive media queries, focus styles |
| JavaScript (ES6) | Validation, password toggle, strength meter |
| Chrome DevTools | Testing (device toolbar, console, Lighthouse) |
| Git & GitHub | Version control |
| GitHub Pages | Hosting |

## Folder structure

```
auth-ui-project/
├── index.html            # Login view
├── signup.html           # Signup view
├── forgot-password.html  # Forgot Password view
├── css/
│   └── style.css         # Shared styles for all views
├── js/
│   ├── validation.js     # Reusable validation rules (Validators object)
│   └── auth.js           # Form behaviour: errors, toggles, submit handling
├── screenshots/          # Screenshots used in the report
└── README.md
```

## Validation rules

| Field | Rules |
|---|---|
| Full name (Signup) | Required, 2–50 characters, letters, spaces, `'`, `.` and `-` only |
| Email (all views) | Required, must look like `name@domain.com` |
| Password (Login) | Required (strength is not checked at login) |
| Password (Signup) | Required, 8+ characters, at least one uppercase letter, one lowercase letter, one number and one special character, no spaces |
| Confirm password | Required, must match the password |
| Terms checkbox | Must be ticked |

All rules live in `js/validation.js` as small reusable functions, so each view uses the same logic.

## Accessibility

- Every input has a `<label for="…">`
- Each error message has an id and is linked to its input with `aria-describedby`. Invalid inputs get `aria-invalid="true"`
- A form-level status message uses `role="status"` / `aria-live="polite"` so screen readers announce the result
- Show/Hide buttons have an `aria-label` and `aria-pressed` state
- Colours meet WCAG 2.2 AA contrast (text ≥ 4.5:1, borders ≥ 3:1)
- Fully usable with the keyboard alone (Tab / Shift+Tab / Enter / Space)

## Security notes

- Passwords are **never** saved to `localStorage` or `sessionStorage`
- Passwords are **never** written to the console or shown inside error messages
- Forms are cleared after a successful submission

## How to run locally

1. Download or clone the repository:
   ```bash
   git clone https://github.com/<your-github-username>/auth-ui-project.git
   ```
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox). No installation is needed.

## Deployment (GitHub Pages)

1. Push the code to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**. Select `main` and `/ (root)`, then click **Save**.
4. After about a minute the site is live at `https://<your-github-username>.github.io/auth-ui-project/`.

## Known limitations

- There is no backend: login, signup and password reset are simulated, and no data is saved.
- "Remember me" is a visual option only. It does not store anything.
- Client-side validation alone is not secure. A real app must validate again on the server.
- No email is actually sent from the Forgot Password page.
