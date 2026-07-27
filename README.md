
# CodeQuery

A community-driven platform for students to share placement experiences, including Online Assessments, interview rounds, HR discussions, and resume feedback. Built with Next.js and Appwrite.

🔗 **Live Demo:** [code-query-five.vercel.app](https://code-query-five.vercel.app/)

## Features
 
- User authentication (Login & Registration)
- **Guest/Demo mode** — browse discussions without creating an account
- Structured posts with Company, Round Type, Role, and Placement Cycle fields
- Filter and search discussions by company, round type, role, and cycle
- Rich text editor for writing posts and answers
- Post answers and participate in discussions
- User profiles with reputation, activity history, and editable details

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
