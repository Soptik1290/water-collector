# Water Collector (Sběrač srážek) 🌧️

A sleek, desktop-first application for tracking and graphing rainfall records. Built specifically as a custom tool for my dad to monitor and log water precipitation, featuring a modern glassmorphism design, local database persistence, and interactive statistical insights.

<p align="center">
  <img src="https://i.imgur.com/NZfsD1p.png" alt="Water Collector Logo" width="200"/>
</p>

## ✨ Features

- **Interactive Rainfall Calendar**: View daily rainfall amounts at a glance with color-coded indicators.
- **Precipitation Logging**: Easily add, edit, or delete rainfall records (in millimeters) for any specific day, complete with custom text notes.
- **Detailed Statistics Dashboard**: Track trends with key metrics including today's precipitation, weekly summaries, monthly aggregates, annual comparisons, and historical comparisons (e.g., this week vs. last week).
- **Beautiful Interactive Charts**: Visualise daily and monthly rainfall distribution using responsive charts.
- **Data Exporting**: Export all database records to **CSV** or **JSON** formats with a single click for backup or external analysis.
- **Local Persistence**: Zero cloud requirements. Data is stored locally in a secure, fast **SQLite** database (`better-sqlite3`).

---

## 🛠️ Technology Stack

The application is built on a modern, lightweight desktop stack:

- **Framework**: [Nextron](https://github.com/saltyshiomix/nextron) (Next.js + Electron integration)
- **Frontend**: [Next.js](https://nextjs.org/) (Pages Router) & [React](https://react.dev/)
- **Styling**: Vanilla CSS with custom CSS variables (featuring vibrant glassmorphic gradients, dark mode accents, and smooth micro-animations)
- **Database**: [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) (high-performance local SQLite database wrapper)
- **Charts**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Language**: TypeScript & JavaScript

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone <repository-url>
   cd water-collector
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Rebuild native dependencies (necessary for `better-sqlite3` to compile for Electron):
   ```bash
   npm run postinstall
   ```

---

## 💻 Development & Build Scripts

In the project directory, you can run:

### Development Mode
Runs the Next.js dev server and launches the Electron application with Hot Module Replacement (HMR) and Chrome DevTools opened:
```bash
npm run dev
```

### Production Build
Compiles the Next.js renderer, bundles the Electron main process, compiles the native sqlite3 binaries, and packages the app using `electron-builder` into a single-file executable installer under the `dist/` directory:
```bash
npm run build
```

---

## 👨‍👦 A Project for My Dad

This project was initially designed and developed as a gift for my dad to replace manual paperwork for tracking rainwater levels. 

Since it's built with love, **suggestions, design ideas, or code improvements are highly welcome!** If you have an idea on how to make this application better, feel free to:
- Open an Issue to discuss suggestions.
- Submit a Pull Request (PR) with bugfixes, performance improvements, or new features.

---

## 📄 License

This project is private and created for personal use. Open-source suggestions are welcome under the project's terms.
