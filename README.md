# Prakanksha's Portfolio Website

A modern, dark-mode-first personal portfolio website built with Vue 3, Vite, and Tailwind CSS.

![Portfolio Preview](./public/og-image.png)

## ✨ Features

- **Dark Mode First** - Beautiful dark theme with pink/purple accents
- **Fully Responsive** - Works perfectly on all devices
- **Smooth Animations** - CSS-based scroll animations and transitions
- **SEO Optimized** - Meta tags, Open Graph, and semantic HTML
- **Clean Architecture** - Component-based structure for easy maintenance
- **Modern Stack** - Vue 3 Composition API + Tailwind CSS

## 🛠️ Tech Stack

- **Framework:** Vue 3 + Vite
- **Styling:** Tailwind CSS
- **Animations:** CSS Animations + Intersection Observer
- **Fonts:** Playfair Display, DM Sans, JetBrains Mono

## 📂 Project Structure

```
├── public/
│   ├── favicon.svg          # Site favicon
│   ├── og-image.png          # Open Graph image
│   ├── resume.pdf            # Downloadable resume
│   └── images/               # Project screenshots
├── src/
│   ├── components/
│   │   ├── Navbar.vue        # Navigation bar
│   │   ├── Hero.vue          # Hero section
│   │   ├── About.vue         # About me section
│   │   ├── Skills.vue        # Skills grid
│   │   ├── Projects.vue      # Project cards
│   │   ├── Resume.vue        # Resume section
│   │   ├── Contact.vue       # Contact form
│   │   └── Footer.vue        # Footer
│   ├── App.vue               # Root component
│   ├── main.js               # Entry point
│   └── style.css             # Global styles
├── index.html                # HTML template
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/prakanksha/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Building for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Personal Information

Update your details in the respective components:

- **Hero.vue** - Name, title, tagline
- **About.vue** - Education, experience, personal traits
- **Skills.vue** - Technical skills and proficiency levels
- **Projects.vue** - Project details and links
- **Contact.vue** - Email and social links
- **Resume.vue** - Professional summary

### Colors

Modify the color scheme in `tailwind.config.js`:

```js
colors: {
  accent: {
    pink: '#f472b6',      // Primary accent
    purple: '#a78bfa',    // Secondary accent
  }
}
```

### Fonts

Update fonts in `index.html` (Google Fonts link) and `tailwind.config.js`:

```js
fontFamily: {
  display: ['Playfair Display', 'serif'],
  body: ['DM Sans', 'sans-serif'],
}
```

### Resume

Replace `public/resume.pdf` with your actual resume.

### Project Images

Add project screenshots to `public/images/`:
- `project-lending.png`
- `project-finance.png`
- `project-auth.png`
- `project-chat.png`
- `project-crm.png`
- `project-dsa.png`

Recommended size: 800x450px (16:9)

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

Or use CLI:
```bash
npm i -g vercel
vercel
```

### Netlify

1. Push your code to GitHub
2. Import project in [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

Or use CLI:
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Manual Deployment

Build the project and upload the `dist/` folder to any static hosting:

```bash
npm run build
# Upload dist/ to your server
```

## 📧 Contact Form Setup

The contact form currently simulates submission. To make it functional:

### Option 1: Formspree
1. Sign up at [Formspree](https://formspree.io)
2. Create a form and get your endpoint
3. Update the form action in `Contact.vue`

### Option 2: Netlify Forms
1. Add `netlify` attribute to form
2. Deploy to Netlify

### Option 3: Custom Backend
Create an API endpoint and update the `handleSubmit` function.

## 📝 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Credits

- Icons: Heroicons
- Fonts: Google Fonts
- Inspiration: Modern portfolio designs

---

Built with ❤️ by Prakanksha

