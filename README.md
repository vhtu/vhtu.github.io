# Academic Portfolio - TS. Võ Hoàng Tú

This is a modern, responsive, and SEO-optimized academic portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- 🌓 **Dark/Light Mode**: Full support for system preferences and manual toggling.
- 🌐 **Multilingual**: Supports English and Vietnamese out of the box using `i18next`.
- ✨ **Animations**: Smooth scroll reveals and interactions powered by Framer Motion.
- 📱 **Responsive**: Fully optimized for Desktop, Tablet, and Mobile devices.
- 📊 **Dynamic Data**: Easy to update content via JSON files in `src/data/`.

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository and navigate into it:
   ```bash
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Customizing Content

All data is stored in the `src/data/` directory to make it easy to update without touching the UI code.

- `timeline.json`: Education and Work Experience.
- `publications.json`: List of research publications.
- `teaching.json`: Courses and subjects taught.
- `stats.json`: Key statistics for the dashboard.

## Deployment to GitHub Pages

This repository is pre-configured with a GitHub Actions workflow (`.github/workflows/deploy.yml`) to automatically deploy to GitHub Pages.

1. Ensure your repository settings have GitHub Pages enabled.
2. Set the source to **GitHub Actions**.
3. Push your code to the `main` branch. The workflow will automatically build and deploy your site.

*Note: If you are deploying to a project page (e.g., `username.github.io/repo-name`), remember to update the `base` option in `vite.config.ts` to `'/repo-name/'`.*
