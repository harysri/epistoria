<div align="center">

<p align="center">
  <img src="./assets/epistoria-logo.svg" alt="Epistoria" width="650" />
</p>

### _AI-Powered Storytelling Platform_

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com)
[![Express](https://img.shields.io/badge/Express-5-000000?style=flat&logo=express)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb)](https://www.mongodb.com/atlas)
[![Gemini](https://img.shields.io/badge/Gemini-2.5_Flash-8E75B2?style=flat&logo=google)](https://deepmind.google/technologies/gemini/)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat)](LICENSE)

**Turn abstract ideas into immersive audio-visual narratives in seconds.**

[🚀 Live Demo](#) • [📖 Documentation](#) • [🐛 Report Bug](#) • [💡 Request Feature](#)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">
<h3>🧠 Generative Narratives</h3>
<p>Proprietary AI engines blend fantasy, sci-fi, and mystery into coherent, engaging plots tailored to your prompts.</p>
</td>
<td width="50%">
<h3>🔊 Neural Voice Engine</h3>
<p>Ultra-realistic text-to-speech with emotive mapping, offering 5+ distinct character voices and dialects via Kokoro TTS.</p>
</td>
</tr>
<tr>
<td width="50%">
<h3>👥 Avatar Companion</h3>
<p>Interactive 3D avatars that lip-sync and emote in real-time as the story unfolds on screen.</p>
</td>
<td width="50%">
<h3>📦 Multi-Format Export</h3>
<p>Seamlessly export to MP3 audiobooks, PDF manuscripts, or shareable web links — all from a single click.</p>
</td>
</tr>
<tr>
<td width="50%">
<h3>🔐 User Authentication</h3>
<p>Secure sign-up/login with JWT tokens, OTP-based password reset, and email verification via Nodemailer.</p>
</td>
<td width="50%">
<h3>📚 Story Library</h3>
<p>Save, search, favorite, and manage your entire story collection with pagination and genre/tone filtering.</p>
</td>
</tr>
</table>

---

## 🛠️ Tech Stack

### Frontend

| Technology                                      | Purpose                 |
| ----------------------------------------------- | ----------------------- |
| [React 19](https://react.dev)                   | UI framework            |
| [Vite 7](https://vitejs.dev)                    | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com)       | Utility-first CSS       |
| [React Router 7](https://reactrouter.com)       | Client-side routing     |
| [Framer Motion](https://www.framer.com/motion/) | Animations              |
| [Lucide React](https://lucide.dev)              | Icon library            |
| [React Hot Toast](https://react-hot-toast.com)  | Toast notifications     |

### Backend

| Technology                                           | Purpose               |
| ---------------------------------------------------- | --------------------- |
| [Express.js 5](https://expressjs.com)                | REST API framework    |
| [Mongoose 9](https://mongoosejs.com)                 | MongoDB ODM           |
| [MongoDB Atlas](https://mongodb.com/atlas)           | NoSQL database        |
| [JWT](https://jwt.io)                                | Authentication tokens |
| [bcrypt](https://github.com/kelektiv/node.bcrypt.js) | Password hashing      |
| [Helmet](https://helmetjs.github.io)                 | Security headers      |
| [CORS](https://github.com/expressjs/cors)            | Cross-origin requests |

### AI & Media

| Technology                                                              | Purpose                             |
| ----------------------------------------------------------------------- | ----------------------------------- |
| [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) | Story text generation               |
| [Kokoro TTS](https://github.com/remsky/Kokoro-FastAPI)                  | Neural text-to-speech (ONNX)        |
| [PDFKit](https://pdfkit.org)                                            | PDF document generation             |
| [Nodemailer](https://nodemailer.com)                                    | Transactional emails (OTP, welcome) |

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Client (Vite + React)             │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Pages   │  │Components│  │  Router (React     │  │
│  │ (8 pages)│  │(Navbar,  │  │   Router v7)      │  │
│  │          │  │ Footer,  │  │  /, /login,        │  │
│  │          │  │ ScrollTo,│  │  /story-generator, │  │
│  │          │  │ Variable │  │  /my-stories, etc. │  │
│  │          │  │Proximity)│  └───────────────────┘  │
│  └──────────┘  └──────────┘                         │
│  ┌────────────────────────────────────────────────┐  │
│  │           HTTP Requests (fetch/axios)          │  │
│  └──────────────────┬─────────────────────────────┘  │
└─────────────────────┼───────────────────────────────┘
                      │ REST API (JSON)
                      ▼
┌─────────────────────────────────────────────────────┐
│              Server (Express.js 5)                   │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │   Auth   │  │  Story   │  │   Middleware       │  │
│  │  Routes  │  │  Routes  │  │  • JWT Auth        │  │
│  │ /signup  │  │ /generate│  │  • CORS            │  │
│  │ /login   │  │ /generate│  │  • Helmet          │  │
│  │ /send-otp│  │  -audio  │  │  • JSON Parser     │  │
│  │ /verify- │  │ /generate│  └───────────────────┘  │
│  │   otp    │  │  -pdf   │                          │
│  └──────────┘  └──────────┘                          │
│  ┌──────────┐  ┌──────────┐                         │
│  │  Stories │  │  History │                         │
│  │  Routes  │  │  Routes  │                         │
│  │  CRUD +  │  │  Save/   │                         │
│  │  Search  │  │  Get/Del │                         │
│  └──────────┘  └──────────┘                         │
│  ┌────────────────────────────────────────────────┐  │
│  │         External AI Services                   │  │
│  │  • Google Gemini 2.5 Flash (Story Gen)         │  │
│  │  • Kokoro TTS (Neural Voice)                   │  │
│  └────────────────────────────────────────────────┘  │
└─────────────────────┬───────────────────────────────┘
                      ▼
              ┌───────────────┐
              │  MongoDB      │
              │  Atlas        │
              │  • members    │
              │  • stories    │
              │  • prompthist.│
              └───────────────┘
```

---

## 📸 Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Story Generator

![Story Generator](./screenshots/story-generator.png)

### My Stories Library

![My Stories](./screenshots/my-stories.png)

### Story Detail

![Story Detail](./screenshots/story-detail.png)

### Voice Settings

![Voice Settings](./screenshots/voice-settings.png)

### Login Page

![Login](./screenshots/login.png)

### Signup page

## ![Signup](./screenshots/signup.png)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18+ (LTS recommended)
- [npm](https://www.npmjs.com) v9+
- MongoDB Atlas account (or local MongoDB instance)
- Google Gemini API key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/<harysri>/epistoria.git
   cd epistoria
   ```

2. **Install frontend dependencies**

   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**

   ```bash
   cd ../server
   npm install
   ```

4. **Set up environment variables** (see below)

5. **Start the backend server**

   ```bash
   cd server
   npm start
   ```

6. **Start the frontend dev server** (in a new terminal)

   ```bash
   cd client
   npm run dev
   ```

7. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔐 Environment Variables

Create a `.env` file in the `/server` directory with the following variables:

```env
# Server
PORT=5000

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?appName=<appname>

# JWT
JWT_SECRET=your_super_secret_jwt_key

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Nodemailer (Gmail SMTP)
EMAIL_USER=your_email@gmail.com
EMAIL_APP_PASSWORD=your_gmail_app_password
```

> **⚠️ Security:** Never commit your `.env` file to version control. Add it to `.gitignore` immediately.

---

## 📁 Folder Structure

```
epistoria/
│
├── client/                         # React frontend (Vite)
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   ├── Components/
│   │   │   ├── Navbar.jsx          # Sidebar/navigation
│   │   │   ├── Footer.jsx          # App footer
│   │   │   ├── ScrollToTop.jsx     # Scroll resets on route change
│   │   │   └── VariableProximity.jsx  # Mouse-reactive letter spacing
│   │   ├── Pages/
│   │   │   ├── Home.jsx            # Landing page
│   │   │   ├── Login.jsx           # User login
│   │   │   ├── Signup.jsx          # User registration
│   │   │   ├── StoryGenerator.jsx  # AI story generation
│   │   │   ├── MyStories.jsx       # Saved stories library
│   │   │   ├── StoryDetail.jsx     # Individual story view
│   │   │   ├── Voicesettings.jsx   # TTS voice configuration
│   │   │   └── ForgotPassword.jsx  # Password reset flow
│   │   ├── App.jsx                 # Root component & routing
│   │   ├── App.css
│   │   ├── index.css               # Tailwind directives
│   │   └── main.jsx                # Entry point
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── package.json
│
├── server/                         # Express.js backend
│   ├── middlewares/
│   │   └── authenticate.js         # JWT verification middleware
│   ├── models/
│   │   ├── member.js               # User schema (Mongoose)
│   │   ├── story.js                # Story schema (Mongoose)
│   │   └── PromptHistory.js        # Prompt history schema
│   ├── Routes/
│   │   ├── Auth.js                 # /api/auth endpoints
│   │   ├── storyGeneration.js      # /api/story endpoints
│   │   ├── stories.js              # /api/stories endpoints
│   │   └── history.js              # /api/history endpoints
│   ├── index.js                    # Server entry point
│   ├── .env                        # Environment variables
│   └── package.json
│
├── screenshots/                    # 📸 Screenshots for README
├── README.md
└── .gitignore
```

---

## 🌐 API Endpoints

### Authentication — `/api/auth`

| Method | Endpoint          | Description                           | Auth |
| ------ | ----------------- | ------------------------------------- | ---- |
| POST   | `/signup`         | Register a new user                   | ❌   |
| POST   | `/login`          | Login with email & password           | ❌   |
| POST   | `/send-otp`       | Send OTP to email for password reset  | ❌   |
| POST   | `/verify-otp`     | Verify the 6-digit OTP                | ❌   |
| POST   | `/reset-password` | Reset password after OTP verification | ❌   |

### Story Generation — `/api/story`

| Method | Endpoint                  | Description                           | Auth |
| ------ | ------------------------- | ------------------------------------- | ---- |
| POST   | `/generate`               | Generate a story via Gemini AI        | ❌   |
| POST   | `/regenerate`             | Regenerate with same parameters       | ❌   |
| POST   | `/generate-audio`         | Convert story text to speech (WAV)    | ❌   |
| POST   | `/generate-audio-preview` | Short TTS preview for voice selection | ❌   |
| POST   | `/generate-pdf`           | Export story as PDF                   | ❌   |
| GET    | `/voices`                 | List available Kokoro TTS voices      | ❌   |

### Saved Stories — `/api/stories`

| Method | Endpoint         | Description                                   | Auth |
| ------ | ---------------- | --------------------------------------------- | ---- |
| POST   | `/save`          | Save a generated story                        | ✅   |
| GET    | `/all`           | Get paginated list of user's stories          | ✅   |
| GET    | `/search/query`  | Search stories by query, genre, or tone       | ✅   |
| GET    | `/favorites/all` | Get user's favorited stories                  | ✅   |
| GET    | `/stats/user`    | Get user stats (total stories, words, genres) | ✅   |
| GET    | `/:id`           | Get a single story by ID                      | ✅   |
| PUT    | `/:id`           | Update a story's metadata                     | ✅   |
| DELETE | `/:id`           | Delete a story                                | ✅   |
| PATCH  | `/:id/favorite`  | Toggle favorite status                        | ✅   |

### Prompt History — `/api/history`

| Method | Endpoint  | Description                            | Auth |
| ------ | --------- | -------------------------------------- | ---- |
| POST   | `/save`   | Save a prompt to history               | ✅   |
| GET    | `/recent` | Get recent prompts (max 10 by default) | ✅   |
| DELETE | `/:id`    | Delete a prompt entry                  | ✅   |

---

## 📖 Usage Guide

### 1. Creating an Account

Navigate to `/signup`, enter your full name, email, and password. A welcome email is sent automatically upon successful registration.

### 2. Generating a Story

1. Go to **Story Generator** (`/story-generator`)
2. Enter a **prompt** describing your desired story
3. Select a **genre** (Fantasy, Sci-Fi, Mystery, Romance, Horror)
4. Choose a **tone** (Adventurous, Melancholic, Humorous, Dark, Inspiring)
5. Click **Generate** — Gemini 2.5 Flash creates a unique narrative in seconds

### 3. Adding Voice Narration

After generation, select a **voice** from 8+ neural TTS options and click **Generate Audio**. The system intelligently chunks the text and produces a natural-sounding WAV file.

### 4. Exporting

Export your story as:

- 📄 **PDF** — formatted manuscript with title page and metadata
- 🔊 **MP3/WAV** — audiobook version with your chosen voice

### 5. Managing Your Library

All saved stories appear under **My Stories** (`/my-stories`). You can:

- Search by keyword, genre, or tone
- Mark favorites for quick access
- View detailed statistics (total stories, words, genre breakdown)

---

## 🚢 Deployment

### Frontend (Vite build)

```bash
cd client
npm run build    # Outputs to /client/dist
```

Deploy the `/client/dist` folder to any static host:

- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)

### Backend (Express + Node)

```bash
cd server
npm start        # Runs nodemon index.js
```

Deploy to:

- [Railway](https://railway.app)
- [Render](https://render.com)
- [Fly.io](https://fly.io)
- [AWS EC2](https://aws.amazon.com/ec2/)

> **Note:** Set all environment variables on your hosting platform — never hardcode secrets.

---

## 🔮 Future Improvements

- [ ] **Collaborative Storytelling** — real-time co-authoring with WebSockets
- [ ] **Multi-language Support** — generate and narrate stories in 20+ languages
- [ ] **Image Generation** — DALL-E / Stable Diffusion integration for illustrated storybooks
- [ ] **Mobile App** — React Native version for iOS & Android
- [ ] **Community Hub** — public story publishing, likes, and comments
- [ ] **Advanced Voice Cloning** — 30-second voice sample cloning
- [ ] **API Public Access** — developer API for third-party integrations
- [ ] **Offline Mode** — PWA support for offline story generation
- [ ] **Analytics Dashboard** — detailed insights into writing habits and story statistics

---

## 🤝 Contributing

Contributions are what make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Scripts

```bash
# Frontend
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run lint     # Run ESLint

# Backend
npm start        # Start with nodemon (auto-reload)
```

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.

---

## 👤 Author

**Srihari Satheeshan**

- GitHub: [@harysri](https://github.com/harysri)
- Email: sriharisatheeshan820@gmail.com

Project Link: [https://github.com/harysri/epistoria](https://github.com/harysri/epistoria)

---

## 🙏 Acknowledgements

- [Google Gemini](https://deepmind.google/technologies/gemini/) — Story generation AI
- [Kokoro TTS](https://github.com/remsky/Kokoro-FastAPI) — Neural text-to-speech
- [Lucide Icons](https://lucide.dev) — Beautiful open-source icons
- [Framer Motion](https://www.framer.com/motion/) — Animation library
- [React Hot Toast](https://react-hot-toast.com) — Toast notifications
- [Tailwind CSS](https://tailwindcss.com) — Utility-first CSS framework
- [Vite](https://vitejs.dev) — Blazing fast build tool

---

<div align="center">
  Made with ❤️ by <a href="https://github.com/harysri">harysri</a>
</div>
