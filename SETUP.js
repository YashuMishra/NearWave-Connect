#!/usr/bin/env node

/**
 * Installation and Setup Guide
 * 
 * This file contains instructions for setting up the Instant Connect application
 */

console.log(`
╔════════════════════════════════════════════════════════════════╗
║          INSTANT CONNECT - Full Stack Setup Guide              ║
╚════════════════════════════════════════════════════════════════╝

📋 PREREQUISITES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Install Node.js & npm
   Download from: https://nodejs.org/ (v16 or higher)
   
2. Verify Installation:
   node --version   # Should show v16.0.0 or higher
   npm --version    # Should show version number

⚡ QUICK START (After Node.js is installed)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Open PowerShell/Terminal in this directory

2. Install dependencies:
   npm install

3. Start the server:
   npm run dev

4. Open another terminal and navigate to the same directory

5. Start the frontend dev server:
   npm run dev

6. Open http://localhost:5173 in your browser

🔑 TEST CREDENTIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a test account:
- Email: test@example.com
- Password: password123
- Name: Test User

Then login with those credentials.

📁 PROJECT STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Instant Connect App/
├── src/                  ← Frontend React components
│   ├── components/      ← Reusable UI components
│   ├── App.jsx         ← Main application
│   └── main.jsx        ← Entry point
├── server/             ← Backend code
│   ├── database.js     ← SQLite setup
│   └── routes.js       ← API endpoints
├── server.js           ← Express server
├── package.json        ← Dependencies
└── README.md          ← Full documentation

🌐 AVAILABLE ENDPOINTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Frontend: http://localhost:5173
Backend:  http://localhost:5000

🎯 FEATURES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ User Authentication (Register/Login)
✅ Discovery Feed (Browse nearby plans)
✅ User Profiles (Create and edit)
✅ Connection Matching (Discover users)
✅ Real-time Messaging (Chat with connections)
✅ Activity Plans (Create 24-hour auto-expiring plans)
✅ User Connections (Connect and accept connections)

🚨 TROUBLESHOOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If npm install fails:
  - Delete node_modules folder
  - Delete package-lock.json
  - Run: npm install again

If port 5000 is in use:
  - The server will attempt to use it
  - Check: netstat -ano | findstr :5000

If frontend doesn't load:
  - Clear browser cache
  - Restart npm run dev
  - Check console for errors

For more help, check README.md

📖 API USAGE EXAMPLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Register:
  POST /api/auth/register
  { "username": "user", "email": "user@test.com", "password": "pass", "name": "User" }

Get Plans:
  GET /api/plans

Create Plan:
  POST /api/plans
  { "user_id": "uuid", "title": "Coffee", "location": "Cafe", ... }

Send Message:
  POST /api/messages
  { "connection_id": "uuid", "sender_id": "uuid", "receiver_id": "uuid", "content": "Hi!" }

═══════════════════════════════════════════════════════════════════

Next Steps:
1. Install Node.js from nodejs.org
2. Come back here and run: npm install
3. Run: npm run dev
4. Visit http://localhost:5173

Happy connecting! 🚀
`);
