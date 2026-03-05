# Node.js History Website

A React-based website documenting the history of Node.js from its creation to the present day.

## Features

- **Timeline**: Explore the complete history of Node.js releases
- **Contributors**: Meet the key people who built the Node.js ecosystem
- **Blog**: Read articles about Node.js history and developments
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- React 18
- React Router DOM
- CSS (custom styling, no frameworks)

## Installation

1. Navigate to the project directory:
   ```bash
   cd nodejs-history-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
nodejs-history-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Timeline/
│   │   ├── ContributorCard/
│   │   └── BlogCard/
│   ├── data/
│   │   ├── timeline.js
│   │   ├── contributors.js
│   │   └── blogPosts.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── TimelinePage.jsx
│   │   ├── ContributorsPage.jsx
│   │   └── BlogPage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.jsx
│   └── index.css
└── package.json
```

## Available Scripts

- `npm start` - Runs the development server
- `npm run build` - Creates an optimized production build
- `npm test` - Runs the test suite

## License

This is an unofficial fan site. Node.js is a trademark of Joyent, Inc.