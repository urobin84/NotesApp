# Notes App

A modern, feature-rich notes application built entirely with vanilla JavaScript and the Web Components API. This project serves as a comprehensive example of building a modular, single-page application (SPA) without a front-end framework.

## What is Webpack and Why is it Used Here?

**Webpack** is a powerful static module bundler for modern JavaScript applications. In this project, it plays a crucial role in the development and build process.

### Key Benefits:

- **Module Bundling**: Webpack takes all our separate JavaScript files (like `NoteApp.js`, `NoteList.js`, etc.) and their dependencies, and bundles them into a single, optimized file (`bundle.js`). This reduces the number of HTTP requests the browser needs to make, improving performance.
- **Dependency Graph**: It intelligently builds a dependency graph, understanding which files depend on others. This ensures that all necessary code is included and loaded in the correct order.
- **Development Server**: The `webpack-dev-server` provides a live-reloading development environment. When you save a file, the browser automatically refreshes with the changes, making the development workflow fast and efficient.
- **Asset Handling**: It processes more than just JavaScript. In this project, it uses `css-loader` and `style-loader` to handle our CSS, bundling it and injecting it directly into the DOM.
- **Production Optimization**: When running the build script (`npm run build`), Webpack optimizes the code by minifying it, removing unused code, and preparing it for a production environment, resulting in smaller file sizes and faster load times for users.

In short, Webpack allows us to write clean, modular code in a modern development environment and then transforms it into an efficient, production-ready application.

## File Structure

The project is organized to keep components and configuration separate and maintainable.

```
NotesApp/
├── components/             # All Web Components for the application
│   ├── AppFooter.js
│   ├── AppHeader.js
│   ├── LoadingIndicator.js
│   ├── ModalDialog.js
│   ├── NoteApp.js          # The main application component
│   ├── NoteControls.js
│   ├── NoteForm.js
│   └── NoteList.js
├── dist/                   # The production-ready build output (generated)
├── .env.example            # Example environment variables
├── node_modules/           # Project dependencies (ignored by Git)
├── .gitignore              # Files and folders to be ignored by Git
├── index.html              # The main HTML file template
├── index.js                # The main entry point for Webpack
├── main.css                # Global styles for the application
├── package.json            # Project metadata and scripts
└── webpack.config.js       # Webpack configuration
```

## How to Run

Follow these steps to get the application running on your local machine.

### Prerequisites

- Node.js (which includes npm) installed on your system.

### 1. Installation

First, create a `.env` file in the root of the project by copying the example file. This file will hold your local environment variables.

```bash
cp .env.example .env
```

Clone the repository and install the required dependencies.

```bash
npm install
```

### 2. Development Mode

To run the application in development mode with live reloading, use the following command. This will start the `webpack-dev-server` and automatically open the app in your default browser.

```bash
npm run start-dev
```

The server will be running at `http://localhost:9000`.

### 3. Building for Production

To create an optimized build for production, run:

```bash
npm run build
```

This command will bundle and minify all assets into the `/dist` directory.

### 4. Running the Production Build

After building the project, you can serve the production files locally to preview the final result.

```bash
npm start
```

This will start a simple server for the `dist` folder, typically available at `http://localhost:3000`.

## Available Scripts

- `npm run start-dev`: Starts the webpack development server.
- `npm run build`: Bundles the application for production.
- `npm start`: Serves the production build from the `dist` directory.
