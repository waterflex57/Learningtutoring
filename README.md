# LearnHub - Learning App for Middle & High School Students

A comprehensive learning platform for Math, Reading, and Science with interactive features.

## Setup Instructions

1. **Install Dependencies**
   ```
   npm install
   ```

2. **Start Development Server**
   ```
   npm run dev
   ```

3. **Open Browser**
   The server will start on `http://localhost:3000` (or the port shown in the terminal)

## Features

- **Authentication**: Create accounts and sign in
- **Light/Dark Mode**: Toggle between themes
- **Subject Themes**: 
  - Math: Blue
  - Reading: Red  
  - Science: Green
- **Grade Selection**: 6th through 12th grade
- **Learning Paths**: Structured curriculum for each subject
- **Quizzes**: Interactive quizzes with immediate feedback
- **Simulations**: 
  - Math: Interactive graph explorer
  - Science: Pendulum and projectile motion simulations

## Deploy on Render

1. **Connect the repo**
   - Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Static Site**.
   - Connect your GitHub account and select the `waterflex57/Learningtutoring` repo (or use **Blueprint** and point to the repo; it will read `render.yaml`).

2. **If creating the site manually**, use:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
   - **Branch:** `main`

3. **SPA routing (React Router)**  
   After the first deploy, open the site → **Redirects/Rewrites** and add:
   - **Type:** Rewrite  
   - **Source:** `/*`  
   - **Destination:** `/index.html`  

   (If you use the repo’s `render.yaml` Blueprint, this rewrite is already defined there.)

4. Click **Create Static Site**. Render will build and deploy; future pushes to `main` will auto-deploy.

## Technology Stack

- React 18
- Vite
- React Router
- Recharts (for graphing)
- CSS with CSS Variables for theming
