#!/usr/bin/env node

/**
 * Instant Connect - Development Server Launcher
 * Starts both frontend (Vite) and backend (Express) servers
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log(`
╔════════════════════════════════════════════════════════════════╗
║          🌍 Instant Connect - Development Server              ║
╚════════════════════════════════════════════════════════════════╝
`);

// Start Backend Server
console.log('🚀 Starting backend server...');
const backend = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

// Wait a moment, then start frontend
setTimeout(() => {
  console.log('\n🎨 Starting frontend dev server...');
  const frontend = spawn('npm', ['run', 'vite'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: true
  });

  frontend.on('error', (err) => {
    console.error('Frontend error:', err);
  });
}, 2000);

backend.on('error', (err) => {
  console.error('Backend error:', err);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n\n👋 Shutting down servers...');
  backend.kill();
  process.exit(0);
});
