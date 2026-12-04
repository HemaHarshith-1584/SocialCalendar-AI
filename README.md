# SocialCalendar-AI

An AI-powered social media calendar application that helps users plan, organize, and manage their social media content.

## About the Project

SocialCalendar-AI is a web-based application designed to simplify social media content planning. It helps users organize their content schedule and manage social media posts in one place.

The application uses AI integration to assist with content-related tasks.

## Features

- AI-powered content assistance
- Social media content planning
- Calendar-based scheduling
- User-friendly interface
- Organized content management
- Backend integration using Node.js and Express.js

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**AI Integration**
- Google Gemini API

**Tools**
- Visual Studio Code
- npm
- Google Chrome

## Project Structure

```text
SocialCalendar-AI/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd SocialCalendar-AI
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
PORT=3000
```

Replace `YOUR_GEMINI_API_KEY` with your own Google Gemini API key.

### 5. Start the Application

```bash
npm start
```

### 6. Open in Browser

```text
http://localhost:3000
```

## Environment Variables

| Variable | Description |
|---|---|
| GEMINI_API_KEY | Google Gemini API key |
| PORT | Backend server port |

## Future Enhancements

- User authentication
- Multiple social media platform integration
- Automated post scheduling
- Analytics dashboard
- Content performance tracking

## Author

**Harshith**

## License

This project is developed for educational purposes.
