---
description: Safely reset the development environment by killing likely zombie processes, cleaning caches, and reinstalling dependencies without corrupting the filesystem.
---

1. Kill any existing Node.js or Vite processes to release file locks.
   - Command: `pkill -f node || true`
   // turbo

2. Wait a moment for the filesystem to release locks (critical step).
   - Command: `sleep 2`
   // turbo

3. Clean the project dependencies and cache.
   - Command: `rm -rf node_modules package-lock.json .vite`
   // turbo

4. Reinstall dependencies.
   - Command: `npm install`

5. Start the development server on IPv4.
   - Command: `npm run dev`
