# 🚀 Getting Started with Instant Connect

Welcome! This guide will help you set up and run the Instant Connect application on your Windows machine.

## ⚙️ Step 1: Install Node.js

Node.js is required to run this application.

### Download Node.js
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Click the **LTS (Long Term Support)** button - it's the recommended version
3. Run the downloaded installer
4. Follow the installation wizard - accept all defaults
5. **Important**: When prompted, make sure to check "Add to PATH"
6. Restart your computer after installation

### Verify Installation
Open a new PowerShell or Command Prompt window and type:
```
node --version
npm --version
```

Both should display version numbers (like `v18.17.0` and `9.6.7`).

## 📁 Step 2: Navigate to Project Folder

Open PowerShell and navigate to the project directory:
```powershell
cd "C:\Users\v-yashraj\OneDrive - Microsoft\Desktop\NearWave Connect App"
```

## 📦 Step 3: Install Dependencies

Run this command to install all required packages:
```
npm install
```

This might take a few minutes. You'll see lots of package names scroll by - this is normal!

Once complete, you should see a message saying installation was successful.

## 🎯 Step 4: Start the Application

You have two options:

### Option A: Quick Start (Easiest)
Run this single command:
```
npm run dev:full
```
This starts both the backend and frontend servers automatically.

### Option B: Manual Start (Two Windows)
**Window 1 - Backend Server:**
```
node server.js
```
You should see: `Server running on http://localhost:5000`

**Window 2 - Frontend (new PowerShell window):**
```
npm run vite
```
You should see: `Local: http://localhost:5173/`

## 🌐 Step 5: Open the Application

Open your web browser and go to:
```
http://localhost:5173
```

You should see the Instant Connect login page!

## 📝 Step 6: Create an Account

1. Click "Sign Up"
2. Fill in the form with test data:
   - **Full Name**: Your Name
   - **Username**: your_username
   - **Email**: your_email@example.com
   - **Password**: password123
3. Click "Create Account"

## 🎮 Try Out Features

### 1. Create a Plan (Feed)
- Go to **Feed** tab
- Click **+ Create Plan**
- Fill in activity details (coffee, dinner, etc.)
- Click **Create Plan**

### 2. Join Existing Plans
- In the **Feed** tab
- See plans created by others
- Click **Join Plan** to participate

### 3. Discover Users
- Go to **Discover** tab
- See user profile cards
- Click **❤️ Connect** to create a connection
- Or click **Pass** to skip

### 4. Send Messages
- Go to **Messages** tab
- Select a connection
- Type a message and hit Send
- Messages appear in real-time!

### 5. Edit Your Profile
- Go to **Profile** tab
- Click **✏️ Edit Profile**
- Update your bio, location, etc.
- Click **Save Changes**

## ✅ Common Issues & Solutions

### Issue: "npm is not recognized"
**Solution**: 
1. You probably haven't installed Node.js yet
2. If you did install it, restart your computer
3. Or try opening a new PowerShell window

### Issue: Port 5000 is already in use
**Solution**:
1. Close any other applications using port 5000
2. Or wait a few seconds and try again

### Issue: Application won't load
**Solution**:
1. Check PowerShell for error messages
2. Clear your browser cache (Ctrl+Shift+Delete)
3. Try opening in a different browser
4. Make sure both servers are running

### Issue: npm install fails
**Solution**:
1. Delete the `node_modules` folder
2. Delete `package-lock.json` file
3. Run `npm install` again

## 📚 Project Structure

```
Instant Connect App/
├── src/                    ← Frontend Code (React)
│   ├── components/        ← UI Components
│   │   ├── Auth.jsx       ← Login/Register
│   │   ├── Feed.jsx       ← Plans Feed
│   │   ├── Discover.jsx   ← User Discovery
│   │   ├── Messages.jsx   ← Messaging
│   │   └── Profile.jsx    ← User Profile
│   └── App.jsx           ← Main App
├── server/               ← Backend Code (Node.js)
│   ├── database.js       ← Database Setup
│   └── routes.js         ← API Routes
└── server.js             ← Express Server
```

## 🔌 API Endpoints Reference

The backend server provides these endpoints (port 5000):

```
Authentication:
  POST   /api/auth/register    - Create new account
  POST   /api/auth/login       - Login to account

Users:
  GET    /api/users            - Get all users
  GET    /api/users/:id        - Get user profile
  PUT    /api/users/:id        - Update profile

Plans:
  POST   /api/plans            - Create plan
  GET    /api/plans            - Get active plans
  POST   /api/plans/:id/join   - Join plan

Connections:
  POST   /api/connections      - Create connection
  GET    /api/users/:id/connections  - Get connections
  POST   /api/connections/:id/accept  - Accept connection

Messages:
  POST   /api/messages         - Send message
  GET    /api/connections/:id/messages - Get messages
```

## 💾 Database

The app uses SQLite (built-in database). A file called `instant_connect.db` will be created automatically when you first start the server.

Tables:
- `users` - User accounts
- `plans` - Activity plans/meetups
- `connections` - User connections/matches
- `messages` - Chat messages
- `plan_participants` - Users in plans

## 🎨 Features Overview

| Feature | Tab | Description |
|---------|-----|-------------|
| Create Plans | Feed | Post activities and meetups |
| Join Plans | Feed | Participate in local activities |
| Discover Users | Discover | Swipe through user profiles |
| Connect | Discover | Send connection requests |
| Chat | Messages | Real-time messaging |
| Profile | Profile | Edit user information |

## 🔐 Security Features

- User authentication with passwords
- Private connections between users
- Connection requests system
- Only connected users can message
- 24-hour auto-expiring plans

## 🛑 Stopping the Application

To stop the servers:
1. Go to the PowerShell window
2. Press **Ctrl + C**
3. Type **Y** if prompted

## 📞 Need Help?

Check the `README.md` file in the project folder for more technical details.

## 🎉 You're All Set!

You now have a fully functional user discovery and connection platform. Have fun connecting with people nearby!

---

**Happy connecting!** 🌍✨
