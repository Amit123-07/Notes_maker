# Notes App

A full-stack web application built with Next.js and MongoDB for managing notes.

## Features

- Create new notes with title and content
- View all notes in a list
- Edit existing notes
- Delete notes
- Automatic timestamp tracking

## Tech Stack

- **Next.js** - React framework for frontend and backend
- **MongoDB** - Database for storing notes
- **Tailwind CSS** - Styling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or MongoDB Atlas)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the root directory:
```
MONGODB_URI=your_mongodb_connection_string
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

- `MONGODB_URI` - Your MongoDB connection string (required)

Example for local MongoDB:
```
MONGODB_URI=mongodb://localhost:27017/notesapp
```

Example for MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/notesapp
```

