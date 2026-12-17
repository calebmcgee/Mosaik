# Mosaik

A social media app where users can post, comment, like, and follow each other.

Live: https://calebmcgee-mosaik.pages.dev (the server sleeps when idle, so the first load can take about a minute)

Use **Continue as Guest** on the login page to try it without making an account.

## Features

- Sign up, login, and logout
- Create and delete posts and comments
- Like posts and comments
- Follow and unfollow users, see followers and following lists
- Search for users
- Dark mode and mobile layout

## Built With

- **Frontend:** React, React Router, Vite, CSS
- **Backend:** Node.js, Express, Passport.js, bcrypt, express-validator
- **Database:** PostgreSQL

The app started with EJS templates, then I moved the frontend to React and turned the Express routes into a JSON API.

## Running Locally

1. Clone the repo and install packages

```bash
npm install
cd client && npm install
```

2. Create a `.env` file in the root folder

```
DATABASE_URL=your_postgres_url
SESSION_SECRET=any_random_string
```

3. Create the tables and add the sample data

```bash
npm run dbsetup
node src/db/seed.js
```

4. Start the server and the client in two terminals

```bash
npm run dev
cd client && npm run dev
```
