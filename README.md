# 👗 Digital Wardrobe

A modern, feature-rich digital wardrobe management app built with **React** and **Vite**. Organize your clothing collection, build outfits, and get insights into your style — all from your browser.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Wardrobe Management** — Add, edit, and delete clothing items with images, categories, colors, and seasons
- **Outfit Builder** — Mix and match items from your wardrobe to create and save outfits
- **Shuffle Outfits** — Randomize outfit combinations for inspiration
- **Dashboard** — View stats like total items, top categories, favorite colors, and recent additions
- **Search & Filter** — Quickly find items by name, category, or season
- **Dark Mode** — Sleek dark theme support
- **Persistent Storage** — All data saved to `localStorage` — no backend required
- **Responsive Design** — Works seamlessly on desktop and mobile

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev) | UI framework |
| [Vite 5](https://vitejs.dev) | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com) | Utility-first styling |
| [React Router v7](https://reactrouter.com) | Client-side routing |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [Lucide React](https://lucide.dev) | Icon library |
| [UUID](https://www.npmjs.com/package/uuid) | Unique ID generation |

---

## 📁 Project Structure

```
digital-wardrobe/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/        # App layout & navigation
│   │   ├── ui/            # Reusable UI (Button, Input)
│   │   └── wardrobe/      # ItemCard, ItemModal
│   ├── context/           # WardrobeCtx (global state)
│   ├── pages/
│   │   ├── DashboardPage.jsx
│   │   ├── WardrobePage.jsx
│   │   └── OutfitBuilderPage.jsx
│   ├── utils/             # Helpers (cn utility)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Divyanshu-245/project_wardrobe.git
cd project_wardrobe

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173/**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📸 Pages

| Page | Description |
|---|---|
| **Dashboard** (`/`) | Overview with stats, recent items, and category breakdown |
| **Wardrobe** (`/wardrobe`) | Full item management with search, filters, and CRUD operations |
| **Outfit Builder** (`/outfits`) | Drag-and-drop style outfit creation with save & shuffle |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Divyanshu-245">Divyanshu</a>
</p>
