# ResumeAI — AI-Powered Resume Builder

## Setup Instructions

### 1. Server Setup
```bash
cd server
npm install
```

Edit `server/.env` and add your OpenAI API key:
```
OPENAI_API_KEY=your_new_openai_key_here
```

Start server:
```bash
node server.js
```
You should see:
- `Server is running at http://localhost:3000`
- `Database connected successfully`

### 2. Client Setup (new terminal)
```bash
cd client
npm install
npm run dev
```

Open: http://localhost:5173

## Environment Variables

### server/.env
```
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=any_random_string
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url
OPENAI_API_KEY=your_openai_key
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

### client/.env
```
VITE_BASE_URL=http://localhost:3000
```
