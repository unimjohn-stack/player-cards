# Arsenal Player Cards ⚽

A simple React and Redux application that displays Arsenal player cards with detailed player information.

## Features

- View Arsenal player cards
- Dynamic player details page using React Router
- Redux state management
- Responsive Bootstrap UI
- Toast notifications for favourites
- Navbar and footer layout

## Tech Stack

- React
- React Redux
- React Router DOM
- Bootstrap
- React Toastify

## Project Structure

```bash
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── CardList.jsx
│   └── CardDetails.jsx
│
├── store/
├── App.jsx
└── main.jsx
```

## Installation

Clone the repository:

```bash
git clone https://github.com/unimjohn-stack/player-cards.git
```

Navigate into the project folder:

```bash
cd player-cards
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Routes

| Route | Description |
|--------|-------------|
| `/` | Displays all Arsenal player cards |
| `/card/:id` | Displays individual player details |

## Future Improvements

- Add Favourite system with Redux
- Search and filter players
- Dark mode
- Team statistics page

## Repository

GitHub: https://github.com/unimjohn-stack/player-cards.git

## Author

Built by **Unim** 🚀