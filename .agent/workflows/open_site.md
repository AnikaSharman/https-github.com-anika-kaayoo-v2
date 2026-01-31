---
description: Open the Kaayoo site, ensuring dependencies are clean and server starts correctly.
---

1. Navigate to the project directory if not already there.
   - Directory: `/Users/anikasharman/Desktop/kaayoo---ev-charging-solutions`

2. Ensure environment is set up (Source NVM).
   - The user uses NVM, so we must source it to find `npm`.
   - Command: `source $HOME/.nvm/nvm.sh`

3. Clean and Install dependencies.
   - If `node_modules` seems corrupt or install hangs, clean it first.
   - // turbo
   - Command: `rm -rf node_modules && source $HOME/.nvm/nvm.sh && npm install`

4. Start the development server.
   - Command: `npm run dev`

5. Open the site in the browser.
   - Use the browser tool to open `http://localhost:5173/kaayoo/`.
