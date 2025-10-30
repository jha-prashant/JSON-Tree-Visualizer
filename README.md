# JSON Tree Visualizer

**Project:** JSON Tree Visualizer  
**Role:** Frontend SDE assignment (APIWIZ)  
**Objective:** Visualize JSON as a hierarchical tree using React Flow with search and highlighting features.

## Features implemented
- Paste JSON input and validate.
- Visualize JSON as a tree using **React Flow**.
- Object / Array / Primitive nodes with distinct background colors.
- Search by JSON path (e.g., `$.user.address.city`) — highlights and centers matched node.
- Click node to copy its JSON path to clipboard (path shown briefly).
- Download tree view as an image (png).
- Fit view control (Fit View).
- Clear/reset input and tree.
- Modular, commented code and documentation.

## How to run locally
1. Clone or download the project files.
2. Install dependencies:
```bash
npm install
```
3. Start dev server:
```bash
npm run dev
```
Open `http://localhost:5173` (or the URL Vite shows).

## Deploy
Build for production:
```bash
npm run build
```
Deploy `dist/` to Netlify / Vercel / GitHub Pages.

## Folder structure
```
json-tree-visualizer/
├─ public/
├─ src/
│  ├─ components/TreeVisualizer.jsx
│  ├─ utils/parseJsonToGraph.js
│  ├─ sample.json
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

## Notes & Improvements
- The layout algorithm is simple — for very deep/large JSON, consider using a hierarchical layout algorithm (dagre) or server-side preprocessing.
- Optional features you can add: Dark/Light mode toggle, copy-button UI, better node tooltips, zoom buttons, and progressive rendering for huge JSON.

## Author / Submission
Prepare a GitHub repo with clear commits and push this scaffold. Ensure `package.json` lists the necessary dependencies.

Good luck — if you want, I can:
- add Dark/Light mode,
- convert to Tailwind,
- add unit tests,
- or create a deploy-ready GitHub Actions workflow.

