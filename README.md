# BeOne Percent - Trading Education Platform

A modern, responsive Next.js website for BeOne Percent, a trading education company. Built with TypeScript, Tailwind CSS, and NextAuth.js for authentication.

## Features

- 🌙 **Dark/Light Mode Toggle** - Built-in theme switching with system preference detection
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 🔐 **Authentication System** - NextAuth.js with credentials provider
- 🎨 **Modern UI Components** - Built with shadcn/ui components
- 🚀 **Performance Optimized** - Next.js 15 with App Router
- 📚 **Protected Routes** - Courses page requires authentication
- 🎭 **Smooth Animations** - Framer Motion for enhanced user experience
- 🗄️ **MongoDB Integration** - Database connection ready for production

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Theme**: next-themes
- **Database**: MongoDB with Mongoose

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)

### Quick Setup

1. **Clone the repository:**
```bash
git clone <your-repo-url>
cd beone_percent
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
# Run the automated setup script
./setup-env.sh

# Or manually create .env.local with:
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017
DB_NAME=beone_percent
```

4. **Start the development server:**
```bash
npm run dev
```

5. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXTAUTH_SECRET` | Secret key for NextAuth.js | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Base URL of your application | `http://localhost:3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017` |
| `DB_NAME` | MongoDB database name | `beone_percent` |

### MongoDB Setup

#### Local MongoDB
```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
sudo apt install mongodb        # Ubuntu

# Start MongoDB service
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Ubuntu
```

#### MongoDB Atlas (Recommended for Production)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env.local`

## Project Structure

```
beone_percent/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── courses/           # Protected courses page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── testimonials/      # Testimonials page
│   ├── community/         # Community page
│   ├── resources/         # Resources page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── privacy-policy/    # Privacy policy page
│   ├── terms/             # Terms and conditions page
│   ├── refund-policy/     # Refund policy page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   ├── auth/              # Authentication components
│   ├── layout/            # Layout components
│   └── providers/         # Context providers
├── lib/                   # Utility functions and config
│   ├── auth.ts            # NextAuth configuration
│   ├── config.ts          # Environment configuration
│   ├── dbConnect.ts       # MongoDB connection
│   └── utils.ts           # Utility functions
├── middleware.ts          # NextAuth middleware
├── tailwind.config.ts     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## Authentication

The platform uses NextAuth.js with a credentials provider for demo purposes. 

### Demo Credentials
- **Email**: demo@beonepercent.com
- **Password**: demo123

### Features
- User registration and login
- Protected routes (courses page)
- Session management
- Automatic redirects

## Pages

### Public Pages
- **Home** (`/`) - Landing page with hero section and features
- **About** (`/about`) - Company information and team
- **Contact** (`/contact`) - Contact form and company information
- **Testimonials** (`/testimonials`) - Customer success stories
- **Community** (`/community`) - Community features and guidelines
- **Resources** (`/resources`) - Trading tools and educational materials
- **Legal Pages** - Privacy Policy, Terms, Refund Policy

### Protected Pages
- **Courses** (`/courses`) - Trading courses (requires authentication)

## API Endpoints

- **`/api/auth/[...nextauth]`** - NextAuth.js authentication routes
- **`/api/health`** - Health check endpoint for monitoring

## Customization

### Colors
The color scheme is defined in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    white: '#ffffff',
    black: '#000000',
  },
  secondary: {
    green: '#22c55e',
    yellow: '#facc15',
    orange: '#f97316',
  }
}
```

### Components
All UI components are built with shadcn/ui and can be customized in the `components/ui/` directory.

### Content
Replace placeholder content in each page component with your actual content. The structure is designed to be easily maintainable.

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Health Check
Test your application health at `/api/health` endpoint.

## Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Environment Variables for Production
```bash
NEXTAUTH_SECRET=your-production-secret-key
NEXTAUTH_URL=https://yourdomain.com
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net
DB_NAME=beone_percent_prod
```

### Recommended Hosting Platforms
- **Vercel** - Optimized for Next.js
- **Netlify** - Great for static sites
- **Railway** - Good for full-stack apps
- **DigitalOcean** - Full control over deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact:
- **Email**: support@beonepercent.com
- **Phone**: +1 (555) 123-4567

## Demo Notes

This is a demo application with the following features:
- Any email/password combination will work for authentication
- All courses are currently free
- Placeholder content is included for demonstration
- Real-world implementation would require database integration and payment processing

## Troubleshooting

### Common Issues

1. **"NEXTAUTH_SECRET is not set" Error**
   - Ensure `.env.local` exists in project root
   - Check that `NEXTAUTH_SECRET` is defined
   - Restart your development server

2. **MongoDB Connection Failed**
   - Verify MongoDB is running
   - Check connection string format
   - Ensure network access is allowed

3. **Environment Variables Not Loading**
   - Restart development server after adding `.env.local`
   - Check file permissions
   - Verify file is in correct location

### Getting Help

- Check the `/api/health` endpoint for system status
- Review the `ENVIRONMENT_SETUP.md` file for detailed setup instructions
- Ensure all required environment variables are set

---

Built with ❤️ for the trading community
