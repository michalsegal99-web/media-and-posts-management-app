# Media and Posts Management App

A React single-page app for managing personal todos, posts, comments and photo albums, backed by a local REST API.

**React 19 · React Router · Vite · json-server**

> Forked from [TamarTB/media-and-posts-management-app](https://github.com/TamarTB/media-and-posts-management-app).

## Features

- **Accounts:** registration in two steps, login, and pages that are only available to logged-in users
- **Todos:** add, edit, complete and delete
- **Posts:** a shared feed where users can edit and delete only their own posts
- **Comments:** add comments, and edit or delete your own
- **Albums:** create and rename albums, and manage their photos with "load more" paging
- **Search and sort** for todos, posts and albums

## Getting started

You need a recent version of [Node.js](https://nodejs.org/) (20.19 or later). The API and the client run in two separate terminals.

**1. API**, on http://localhost:3000

```bash
cd server
npm install
npm run json:server
```

**2. Client**

```bash
cd my-app
npm install
npm install react-router-dom
npm run dev
```

Open the address that Vite prints, usually http://localhost:5173.

To try it with sample data, log in as `Bret` with the password `12`.

## Project structure

```text
├── server/
│   └── db.json           # Sample data served by json-server
└── my-app/src/
    ├── api/              # Requests to the REST API
    ├── components/       # Todo, post, album and shared components
    ├── context/          # Logged-in user state
    ├── pages/            # One component per page
    ├── routes/           # Protected and public routes
    └── styles/
```

## Note

This is a learning project. Login is checked in the browser and passwords are stored as plain text, so don't use real passwords.
