# 🎮 Valorant Player Dashboard

A modern, responsive Valorant match history dashboard built with **Next.js**, **TypeScript**, and **Tailwind CSS**. The app fetches player data from a local JSON file and presents match history, statistics, and performance insights in a clean, interactive UI.

---

## Setup Instructions

Follow these steps to run the project locally:

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd valorant-dashboard
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

Visit:

```
http://localhost:3000
```

The dashboard fetches data using:

```ts
fetch('/player.json')
```

So ensure `player.json` is located in the **/public** directory.

---

##  Features Implemented

### Core Features

*  **Match History Dashboard** – Displays a list of recent matches
*  **Player Statistics** – Kills, deaths, assists, win/loss status
*  **Match Details** – Map played, agent used, match result
*  **Responsive Design** – Works seamlessly on desktop and mobile

### UI & UX Enhancements

*  **Dark / Light Mode Toggle**
*  **Clean Tailwind-based UI** with consistent spacing and typography
*  **Fast Rendering** using Next.js App Router
*  **Reusable Components** for maintainability

### Bonus / Extra Features

* **Stat Highlights** (K/D ratio, win rate indicators)
* **Conditional Styling** based on win/loss
* **Type-safe Data Handling** with TypeScript interfaces

---

## Challenges & Solutions

### 1. Theme Toggle Not Applying Styles

**Challenge:**
The `dark` class was being added to the DOM but UI styles were not updating.

**Solution:**
Ensured Tailwind was configured with:

```js
darkMode: 'class'
```

and verified that global styles were wrapped correctly so the `dark` class applied at the root layout level.

---

### 2. Data Fetching from Local JSON

**Challenge:**
Handling client-side data fetching correctly within the App Router.

**Solution:**
Used `fetch('/player.json')` inside client components and ensured the JSON file lived in the `public` directory.

---

### 3. Type Safety with Dynamic Data

**Challenge:**
Preventing runtime errors when rendering match data.

**Solution:**
Defined clear TypeScript interfaces for player stats and matches, and added optional chaining where necessary.

---

## Time Spent

**Total Time:** ~ **12 hours**
---

## Tech Stack

* **Next.js (App Router)**
* **TypeScript**
* **Tailwind CSS**

---

## Final Notes

This project focuses on clean architecture, good UX, and scalability. The component structure allows for easy extension (API integration, filters, pagination, etc.) once a backend is introduced.

Thanks for reviewing! 🚀
