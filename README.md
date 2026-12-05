# PulseChat

A full-stack, real-time messaging app built with Next.js, PostgreSQL and Stream.

**Live demo:** [pulsechat-eight.vercel.app](https://pulsechat-eight.vercel.app/)

---

## Features

- **Real-time messaging:** live conversations with reactions and read receipts
- **Group chats:** create channels and add other users
- **User discovery:** find people on the platform and start a conversation
- **Video calls:** one-click calls powered by Stream Video
- **Authentication:** sign up, log in and persistent sessions with Better Auth
- **Responsive UI:** built from 18+ reusable React components and 4 custom hooks

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS v4, shadcn/ui, lucide-react |
| Forms and validation | React Hook Form, Zod |
| Auth | Better Auth |
| Database | PostgreSQL (Neon) with Prisma ORM |
| Real-time chat | Stream Chat (`stream-chat`, `stream-chat-react`) |
| Video | Stream Video (`@stream-io/video-react-sdk`) |
| Hosting | Vercel |

## Architecture

```mermaid
flowchart LR
    B[Browser<br/>React UI + hooks] -- HTTP --> N[Next.js<br/>App Router + API routes]
    N -- Prisma --> DB[(PostgreSQL)]
    N -- signs user token --> S[Stream]
    B <-- websocket: messages, reactions, calls --> S
```

- **Next.js** serves the UI and the API routes.
- **Better Auth** handles sign-up, login and sessions. User and session data are stored in **PostgreSQL** through **Prisma** (4 relational models).
- The server signs a **Stream** user token for each logged-in user. The browser then connects to Stream directly, so messages, reactions, read receipts and calls arrive in real time without polling the server.

## Getting started

### Prerequisites

- Node.js 20+
- A PostgreSQL database (for example a free [Neon](https://neon.tech) project)
- A [Stream](https://getstream.io) account (API key and secret)

### 1. Clone and install

```bash
git clone https://github.com/Raji-Anand/pulsechat.git
cd pulsechat
npm install
```

### 2. Set environment variables

Create a `.env` file in the project root:

```bash
DATABASE_URL="postgresql://..."
BETTER_AUTH_SECRET="a-long-random-string"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STREAM_API_KEY="your-stream-api-key"
STREAM_API_SECRET="your-stream-api-secret"
```

### 3. Set up the database

```bash
npx prisma migrate dev
```

### 4. Run it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Lint with ESLint |

## What I learned

- Splitting responsibilities between my own backend (auth, users, data) and a managed real-time service (Stream), and keeping the secret key on the server by issuing short-lived user tokens.
- Modeling relational data with Prisma and running migrations against a hosted Postgres database.
- Structuring a Next.js App Router project around reusable components and custom hooks so new chat features don't mean rewriting screens.

## Roadmap

- [ ] Typing indicators and online presence
- [ ] File and image sharing
- [ ] Message search
- [ ] Tests for API routes

## Author

**Rajeswari Anand** · CS + Math at UMass Amherst
[GitHub](https://github.com/Raji-Anand) · [LinkedIn](https://www.linkedin.com/in/rajeswari-archunan-anand-9599731b5/) · raji.anand.dxb@gmail.com
