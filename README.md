# Event Feedback Hub

## Tech Stack

- **Frontend:** React, Apollo Client, Vite
- **API:** GraphQL, Apollo Server, WebSocket subscriptions
- **Database:** SQLite, Prisma ORM

## Setup

```bash
npm install
npm run db:seed
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:4000/graphql

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both client and server |
| `npm run dev:server` | Start server only |
| `npm run dev:client` | Start client only |
| `npm run db:seed` | Seed database with sample data |
