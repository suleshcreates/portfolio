# Sulesh Waghmare - Creative Developer Portfolio

A premium, interactive, and highly responsive digital portfolio showcasing my work as a Full-Stack Developer and UI/UX Designer. Built with React, TypeScript, and modern animation libraries to deliver a seamless user experience.

![Portfolio Preview](./public/projects/portfolio-preview.png)

## 🚀 Live Demo
[https://suleshcreates-fc2f3.web.app](https://suleshcreates-fc2f3.web.app)

## 🛠️ Tech Stack & Technologies

*   **Core**: React 18, TypeScript, Vite
*   **Styling**: Tailwind CSS, PostCSS
*   **Animations**: Framer Motion, GSAP
*   **UI Components**: Radix UI (shadcn/ui), Spline (3D Elements), Lucide React
*   **Routing**: React Router DOM
*   **Deployment**: Firebase Hosting

## ✨ Key Features

*   **Immersive 3D UI**: Integration of custom Spline 3D models and interactive elements to create a premium aesthetic.
*   **Cinematic Project Showcase**: A high-end, responsive case study modal featuring 21:9 cinematic carousels and smooth Framer Motion transitions.
*   **Performance Optimized**: Lazy loading, intelligent code splitting with Vite, and highly optimized animation loops ensuring 60fps performance.
*   **Fully Responsive**: Built with a mobile-first approach using fluid typography (`clamp()`) and adaptive CSS Grid/Flexbox layouts.
*   **Modern Theming**: Sophisticated dark-mode design with subtle glassmorphism and animated grain gradients.

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI elements (Hero, About, Contact, etc.)
│   ├── ui/              # Primitive components (Radix/shadcn)
│   └── CaseStudyModal.tsx # Cinematic project showcase modal
├── pages/               # Main route views
│   ├── Index.tsx        # Landing Page
│   ├── AboutPage.tsx    # Detailed About section
│   └── FreelancePage.tsx # Client Work / Case Studies
├── hooks/               # Custom React hooks (e.g., useMobileDetection)
├── index.css            # Global Tailwind styling & animations
└── main.tsx             # Application entry point
```

## ⚙️ Local Development

### Prerequisites
*   Node.js (v18+)
*   npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/suleshcreates/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure contact form (EmailJS)**:
    ```bash
    cp .env.example .env
    ```
    Fill these variables in `.env`:
    - `VITE_EMAILJS_SERVICE_ID`
    - `VITE_EMAILJS_TEMPLATE_ID`
    - `VITE_EMAILJS_PUBLIC_KEY`

4.  **Run the development server**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 📦 Building for Production

Create an optimized production build:
```bash
npm run build
```
The compiled assets will be generated in the `dist` directory, ready for deployment.

## 🤝 Connect

*   **LinkedIn**: [in/suleshcreates](https://www.linkedin.com/in/suleshcreates)
*   **GitHub**: [@suleshcreates](https://github.com/suleshcreates)
*   **Instagram**: [@sulesh_25_11](https://www.instagram.com/sulesh_25_11?utm_source=qr)
*   **Email**: suleshcreates@gmail.com

---
*Designed & Engineered by Sulesh Waghmare.*
