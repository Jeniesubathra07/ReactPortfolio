# React 18+ Portfolio

A modern, responsive portfolio application built with React 18, Vite, and Framer Motion, designed to showcase React expertise.

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm

### Installation

1.  Clone the repository (if applicable)
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

Start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

Create a production-ready build:
```bash
npm run build
```
The output will be in the `dist` directory.

### Deployment

To deploy (e.g., to Netlify, Vercel, or GitHub Pages):
1.  Run `npm run build`.
2.  Upload the `dist` folder or connect your repository to the hosting provider.
3.  Ensure your build settings are set to `npm run build` and publish directory to `dist`.

## Project Structure

-   `src/components`: UI Components (Navbar, Hero, About, etc.)
-   `src/data`: Mock data files (`projects.js`, `certificates.js`)
-   `src/hooks`: Custom hooks (`useScrollReveal.js`)
-   `src/pages`: Page layouts (`Home.jsx`)

## Customization

-   **Add Projects**: Edit `src/data/projects.js`
-   **Add Certificates**: Edit `src/data/certificates.js`
-   **Styles**: Modify `src/index.css` for global themes.
