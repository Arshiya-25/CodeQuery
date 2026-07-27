
# CodeQuery

A full-stack developer Q&A platform inspired by Stack Overflow, built with Next.js and Appwrite. Users can create accounts, ask programming questions, post answers, vote on content, and build reputation through community interaction.

🔗 **Live Demo:** [code-query-five.vercel.app](https://code-query-five.vercel.app/)

## Features

- User authentication (Login & Registration)
- Ask, edit, and delete questions
- Rich text editor for writing questions and answers
- Post answers and participate in discussions
- Upvote and downvote questions & answers
- User profiles with activity history
- Search questions and Responsive modern UI

## Tech Stack

**Frontend**
- Next.js 
- React
- TypeScript
- Tailwind CSS
- Magic UI
- Framer Motion

**Backend**
- Appwrite
- Appwrite Authentication
- Appwrite Database
- Appwrite Storage

## Project Structure

```text
src/
├── app/
├── components/
├── lib/
├── models/
├── store/
└── utils/
```

## Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/CodeQuery.git
cd CodeQuery
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file and add your Appwrite credentials.

```env
NEXT_PUBLIC_APPWRITE_HOST_URL=
NEXT_PUBLIC_APPWRITE_PROJECT_ID=
APPWRITE_API_KEY=
```

### Run the development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

