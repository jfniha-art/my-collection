# My Collection

## Student Information

- **Name:** Jannatul Ferdous Niha
- **Student ID:** C253231
- **Course:** CSE-2340 (Software Development 1)
- **Topic:** Favourite Movies Collection
- **University:** International Islamic University Chittagong

## About The Project

My Collection is a simple React application where users can explore a collection of my favourite movies. Users can view movie details, search movies by name or category, and navigate between different pages.

## Features

- Home page with a welcome message and total movie count.
- Movies page displaying all movies.
- Search movies by name or category.
- Dynamic movie count.
- Individual movie details page.
- Back to Items button.
- Invalid movie ID handling.
- About page with student information.
- Responsive design.
- Navigation bar with active page highlighting.
- Custom 404 page for unknown routes.

## Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- CSS
- useState
- useParams

## Project Structure

```text
my-collection/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ItemCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Items.jsx
│   │   ├── ItemDetails.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   └── items.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

**Requirements:** Node.js v22 or higher.

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Run the project

```bash
npm run dev
```

### Step 3: Open in browser

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Available Pages

| Address | Description |
|---|---|
| `/` | Home page |
| `/items` | Movie collection with search |
| `/items/:id` | Individual movie details |
| `/about` | Student information |
| Any unknown URL | 404 Not Found page |

## What Was Hardest?

Understanding dynamic routing with useParams and implementing search functionality using useState was the most challenging part of this project. I learned how React components communicate through props and how to display data dynamically using the map() method.

## Conclusion

This project helped me understand the basics of React, component-based development, props, state management, dynamic routing, and responsive CSS.

I enjoyed building this Favourite Movies Collection as my React assignment.