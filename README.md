# Product Management Dashboard

A responsive product management dashboard built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- Display products with name, price, category, stock, and image
- Search products by name with debounce
- Filter products by category
- Sort products by price and name
- Add, edit, and delete products
- Form validation
- Save products using LocalStorage
- Dark Mode and Light Mode
- Pagination
- Toast notifications
- Responsive design for desktop, tablet, and mobile

## Technologies

- Next.js
- React
- TypeScript
- JavaScript
- Tailwind CSS
- React Hooks
- LocalStorage
- Lucide React

## Project Structure

```text
product-management/
├── app/
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── ProductTable.tsx
├── utils/
│   ├── productUtils.js
│   ├── productSort.js
│   └── useDebounce.ts
├── public/
└── README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Author

Developed as an internship final project.
