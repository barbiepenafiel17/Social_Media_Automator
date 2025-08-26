# SOCMED Post - Social Media Post Automator

A web application that lets users compose, schedule, and auto-post content to multiple social platforms (X/Twitter, Facebook Pages/Instagram via Meta Graph, LinkedIn Company/User).

## Features

- **Unified Post Composer**: Write once, publish everywhere with platform-specific customizations
- **Smart Scheduling**: Calendar and list views for scheduled posts with timezone support
- **Media Library**: Store and organize your images and videos
- **Team Collaboration**: Multiple roles with approval workflows
- **Analytics**: Track performance across all platforms in one place

## Tech Stack

- **Frontend**: Next.js (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API routes/server actions, Node.js
- **Auth**: NextAuth (Google sign-in; platform connections via each provider's OAuth)
- **Database**: PostgreSQL + Prisma ORM
- **Queue & Scheduling**: Redis + BullMQ or Vercel Cron + Upstash Redis
- **Storage**: Cloudinary for media storage
- **Deployment**: Vercel for hosting

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL
- Redis (optional for development, required for production)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/socmed-post-automator.git
   cd socmed-post-automator
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up environment variables
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Set up the database
   ```bash
   npx prisma migrate dev
   ```

5. Run the development server
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

The project follows the Next.js App Router structure with route groups for marketing pages and dashboard functionality.

```
app/
├─ (marketing)/ - Public-facing pages
├─ (dashboard)/ - Authenticated user dashboard
├─ api/ - API routes
├─ auth/ - Authentication routes
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
