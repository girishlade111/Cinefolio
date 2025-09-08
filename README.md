# Cinefolio

Cinefolio is a modern, interactive movie streaming platform built with Next.js. It allows users to browse movies, watch trailers, manage a personal watchlist, and get AI-powered movie recommendations.

## Key Features

-   **Browse Movies**: Explore a curated list of movies with details like genre, year, and rating.
-   **Search Functionality**: Easily find movies by title.
-   **Movie Details**: View detailed information for each movie, including a poster, description, and embedded video player.
-   **Personal Watchlist**: Add or remove movies from a personal watchlist that persists in the browser.
-   **AI Movie Recommender**: Get personalized movie suggestions based on your viewing history using a powerful AI model (Genkit).
-   **Responsive Design**: A beautiful and functional interface that works seamlessly on desktops, tablets, and mobile devices.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine.

### Installation

1.  Clone the repo:
    ```sh
    git clone https://github.com/your-username/cinefolio.git
    ```
2.  Install NPM packages:
    ```sh
    npm install
    ```

### Running the Application

-   **Development Mode**: To run the app in development mode with hot-reloading, execute:
    ```sh
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) to view it in the browser.

-   **Production Build**: To build the application for production, run:
    ```sh
    npm run build
    ```

-   **Start Production Server**: To start the production server, use:
    ```sh
    npm start
    ```

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **UI Library**: [React](https://reactjs.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
-   **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
-   **Deployment**: Firebase App Hosting
