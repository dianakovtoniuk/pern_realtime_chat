# PERN Realtime Chat

A real-time one-to-one chat app with authentication and online status.

## Features

- Sign up, log in and log out with JWT stored in cookies
- Real-time messaging with Socket.io
- Online user status
- User search

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Zustand, Tailwind CSS, daisyUI
- **Backend:** Node.js, Express, TypeScript, Socket.io, Prisma
- **Database:** PostgreSQL

## Getting Started

Create a `.env` file in the root directory:

```env
DATABASE_URL=
JWT_SECRET=
NODE_ENV=development
PORT=5001
```

Install dependencies and set up the database:

```bash
npm install
npm install --prefix frontend
npx prisma db push --schema=backend/prisma/schema.prisma
```

Run the backend and frontend in separate terminals:

```bash
npm run dev
npm run dev --prefix frontend
```

## Credits

Based on an MIT-licensed project by Burak. See [LICENSE](LICENSE).
