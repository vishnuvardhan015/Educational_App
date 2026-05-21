# Sparkly Educational Landing Page

A modern and responsive educational website landing page built with React, Vite, and Tailwind CSS. This project includes two homepage variations inspired by a Figma concept, reusable UI components, smooth micro-interactions, and a clean folder structure suitable for production-ready frontend work.

## Overview

Sparkly is designed as a polished landing page for an online learning platform. The website highlights mentors, courses, registration calls-to-action, newsletter capture, and recruitment sections for educators. The project is structured to keep layout, shared components, and homepage-specific sections modular and easy to maintain.

## Features

- Two homepage variants with separate route-based page flows
- Responsive navigation with homepage dropdown switching
- Reusable shared layout, button, input, container, and section title components
- Mentor showcase, hero sections, CTA banners, and footer newsletter blocks
- Smooth hover effects and lightweight motion with Framer Motion
- Netlify-ready SPA routing configuration
- Clean and scalable React project structure

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 3
- React Router DOM
- Framer Motion
- React Icons
- ESLint

## Project Structure

```text
src/
├── components/
│   ├── common/
│   └── layout/
├── features/
│   ├── home1/
│   └── home2/
├── hooks/
├── pages/
├── routes/
└── utils/
```

## Pages

- `Home Page 1` focuses on a split hero layout, mentor cards, join-team section, and newsletter banner.
- `Home Page 2` includes a centered hero layout, account registration CTA, mentor grid, and alternate join-team presentation.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Routing

The project uses React Router with the following main routes:

- `/home-1`
- `/home-2`

The default route redirects to `home-1`.

## Deployment

This project is prepared for Netlify deployment.

Included setup:

- `netlify.toml` for build and publish configuration
- `public/_redirects` for SPA routing support

### Netlify Build Settings

- Build command: `npm run build`
- Publish directory: `dist`

## Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates the production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Design Notes

The website was developed from a Figma-inspired educational landing page concept and organized into reusable components for maintainability. The current implementation focuses on strong visual structure, responsiveness, and production-friendly code organization.

## Author

Created by Harsha.

## License

This project is for educational and portfolio use unless you choose to add a separate license.
