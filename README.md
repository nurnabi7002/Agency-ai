
# Agency.ai Landing Page

<img src="public/og-image.png" alt="Agency.ai Landing Page Banner">

A modern, responsive landing page for Agency.ai, a creative digital agency focused on transforming ideas into digital impact. Featuring services, project showcases, team profiles, newsletter subscription, and a contact form. Built with React, Vite, Tailwind CSS, and Motion, this project demonstrates reusable component architecture, responsive design, smooth animations, and foundational SEO practices.

### Live Demo

[https://agency-ai-nr-portfolio-297349283.netlify.app/](https://agency-ai-nr-portfolio-297349283.netlify.app/)

## Technologies

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Motion

## Features

- **Responsive Design:** Mobile-first layout that adapts seamlessly across desktop, tablet, and mobile devices using Tailwind CSS.

- **Reusable Components:** Modular React components for navigation, hero, services, projects, team, contact form, and footer sections.

- **Smooth Animations:** Powered by Motion with scroll-triggered entrance animations, staggered effects, and interactive hover transitions.

- **Dynamic Content:** Services, projects, team members, navigation links, and social links are managed through a centralized data file.

- **Newsletter Subscription:** Includes an email subscription form with asynchronous API requests, loading states, and success/error feedback.

- **Interactive Contact Form:** Features name, email, subject, and message fields with form validation and asynchronous API submission.

- **SEO Basics:** Includes semantic HTML, meta descriptions, Open Graph metadata, Twitter cards, and favicon support for better discoverability and social sharing.

- **Image Optimization:** Uses lazy loading and asynchronous image decoding for improved image loading performance.

- **Deploy-Ready:** Configured for a production build using `npm run build` and deployment on Netlify or any static hosting platform.

---

## 📁 Folder Structure

```text
Agency.ai/
├── public/
│   ├── Banner.png
│   ├── favicon.svg
│   └── og-image.png        # Social share banner
├── src/
│   ├── assets/
│   │   └── data/
│   │       └── data.js     # Centralized website content
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── CompaniesBanner.jsx
│   │   ├── Services.jsx
│   │   ├── Works.jsx
│   │   ├── Team.jsx
│   │   ├── ReachUs.jsx
│   │   └── Footer.jsx
│   ├── images/             # Images, icons, and logos
│   ├── App.css
│   ├── App.js
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .env                    # Environment variables
```

---

## SEO and Performance Notes

- **Metadata:** Open Graph tags, Twitter cards, meta descriptions, and a dedicated `og-image.png` are configured for social media previews.

- **Image Optimization:** Images use `loading="lazy"` and `decoding="async"` where appropriate to improve loading performance.

- **Semantic HTML:** Structured sections and heading hierarchy help improve accessibility and search engine understanding.

- **Lighthouse Target:** The project is built with performance, accessibility, best practices, and SEO in mind, aiming for a Lighthouse score of 90 or above.

---

## API Configuration

The project uses environment variables to configure API endpoints.

Create a `.env` file in the project root:

```env
VITE_API_URL=https://jsonplaceholder.typicode.com/posts
```

**Note:** JSONPlaceholder is used as a testing API. Newsletter and contact form submissions demonstrate asynchronous request handling but do not send actual emails or permanently store submissions.

For production email functionality, connect a backend API with an email service provider.

---

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## License

This project is intended for portfolio and educational purposes. Feel free to reference the structure and development patterns, but please do not republish the design as your own.
