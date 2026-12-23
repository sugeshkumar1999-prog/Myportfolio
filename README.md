# G. Sugesh Kumar — Engineering Design Portfolio

A mechanical-engineering-focused React + Vite portfolio with an interactive Three.js mechanical assembly in the hero section.

## Run locally
Requirements: Node.js 18+ and npm.
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Profile details
Edit the `profile` object near the top of `src/App.jsx`. The LinkedIn, phone and email values are taken from the supplied resume. `github` is intentionally blank because no GitHub profile URL was supplied.

## Resume
The original supplied resume is included unchanged at `public/resume.pdf` and is downloaded as `G_Sugesh_Kumar_Resume.pdf`.

## 3D scene
`src/components/MechanicalScene.jsx` uses React Three Fiber and Drei to render a procedural interactive gear assembly. Users can drag to rotate and scroll to zoom. It is a decorative engineering visual, not a CAD model of one of the listed projects.

## Project visuals
Project summaries are based on the supplied resume. The current project cards use illustrative icon-based graphics rather than claiming to show actual prototype photos or CAD renders. Replace/add your own real project images or GLB models when available.

## Contact form
No backend or email service is configured. The form validates inputs and opens the visitor's default email application with a prefilled subject and body. It does not store or send form data itself.

## Deploy
Deploy to Vercel using `npm run build` as the build command and `dist` as the output directory.
