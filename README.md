# Instant Connect - Full Stack Application

Meet people nearby today! A modern, real-time social connection platform for discovering and connecting with people in your area.

## 🌟 Features

- **User Authentication**: Secure registration and login system
- **Discovery Feed**: Browse plans and activities happening nearby
- **User Profiles**: Create and customize your profile with bio and location
- **Connection Matching**: Discover and connect with other users
- **Real-time Messaging**: Chat with your connections via WebSocket
- **Activity Plans**: Create and join local plans/meetups with auto-expiring in 24 hours
- **Verified Users**: Safety-focused platform with user verification

## 📋 Tech Stack

**Frontend:**
- React 18
- Vite (Build tool)
- CSS3 (Modern styling)

**Backend:**
- Node.js + Express
- WebSocket for real-time messaging
- SQLite3 (Database)

## 🚀 Quick Start

### Prerequisites
- **Node.js 16+** - [Download here](https://nodejs.org/)
- npm (comes with Node.js)

### Installation Steps

#### Step 1: Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Restart your computer to apply PATH changes

#### Step 2: Verify Installation
Open PowerShell/Command Prompt and run:
```bash
node --version
npm --version
```
Both commands should display version numbers.

#### Step 3: Install Project Dependencies
Navigate to the project folder and run:
```bash
npm install
```

This will install all required packages from `package.json`.

#### Step 4: Start the Application

**Option A - Automatic (Recommended):**
```bash
npm run dev
```
This command starts the entire application (backend + frontend).

**Option B - Manual (Two Terminals):**

Terminal 1 - Start Backend Server:
```bash
node server.js
```
You should see: `Server running on http://localhost:5000`

Terminal 2 - Start Frontend Dev Server:
```bash
npm run dev
```
You should see: `http://localhost:5173`

#### Step 5: Access the Application
Open your browser and visit: **http://localhost:5173**

### Building for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
├── src/                    # Frontend React components
│   ├── components/        # Reusable components
│   ├── pages/            # Page components
│   ├── App.jsx           # Main App component
│   └── main.jsx          # Entry point
├── server/               # Backend code
│   ├── database.js       # SQLite database setup
│   └── routes.js         # API routes
├── server.js             # Express server setup
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Plans/Activities
- `POST /api/plans` - Create new plan
- `GET /api/plans` - Get all active plans
- `POST /api/plans/:id/join` - Join a plan

### Connections
- `POST /api/connections` - Create connection request
- `GET /api/users/:id/connections` - Get user's connections
- `POST /api/connections/:id/accept` - Accept connection

### Messages
- `POST /api/messages` - Send message
- `GET /api/connections/:id/messages` - Get messages for connection
- `PUT /api/messages/:id/read` - Mark message as read

## 🎨 UI Features

- Modern gradient design with purple theme
- Responsive mobile-friendly layout
- Smooth animations and transitions
- Card-based UI for activities and profiles
- Real-time messaging interface

## 💾 Database Schema

- **users** - User profiles and authentication
- **plans** - Activity plans/meetups
- **plan_participants** - Users participating in plans
- **connections** - User connections/matches
- **messages** - Chat messages
- **user_interests** - User interests/hobbies

## 🔒 Security Features

- User authentication with password
- Connection requests system
- Private messaging between connected users
- Auto-expiring plans (24 hours)

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📝 License

MIT License

## 👥 Support

For issues or questions, please create an issue in the repository.

## 🎓 Getting Started with Test Data

### Test Account
Create a new account with these details:
- **Email**: test@example.com
- **Password**: test123
- **Name**: Test User

### What to Try

1. **Create Plans**: Go to Feed tab → Click "Create Plan" → Add details about what you'd like to do
2. **Discover Users**: Go to Discover tab → See user cards → Click Connect to match
3. **Join Plans**: Go to Feed → Browse plans → Click "Join Plan" to participate
4. **Message**: Go to Messages tab → Select a connection → Start chatting

---

**Built with ❤️ for connecting people nearby**
