# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# NextAuth Configuration
NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017
DB_NAME=beone_percent
```

## How to Create .env.local

1. **Create the file:**
   ```bash
   touch .env.local
   ```

2. **Add the content:**
   ```bash
   echo "NEXTAUTH_SECRET=your-super-secret-key-here-change-this-in-production" >> .env.local
   echo "NEXTAUTH_URL=http://localhost:3000" >> .env.local
   echo "MONGODB_URI=mongodb://localhost:27017" >> .env.local
   echo "DB_NAME=beone_percent" >> .env.local
   ```

3. **Or manually edit the file** with your preferred text editor

## Environment Variable Details

### NEXTAUTH_SECRET
- **Required**: Yes
- **Description**: Secret key for NextAuth.js encryption
- **Example**: `your-super-secret-key-here-change-this-in-production`
- **Note**: Change this in production to a secure random string

### NEXTAUTH_URL
- **Required**: Yes
- **Description**: Base URL of your application
- **Development**: `http://localhost:3000`
- **Production**: `https://yourdomain.com`

### MONGODB_URI
- **Required**: Yes
- **Description**: MongoDB connection string
- **Local**: `mongodb://localhost:27017`
- **Atlas**: `mongodb+srv://username:password@cluster.mongodb.net`

### DB_NAME
- **Required**: Yes
- **Description**: Name of your MongoDB database
- **Example**: `beone_percent`

## Production Considerations

1. **Generate a secure NEXTAUTH_SECRET:**
   ```bash
   openssl rand -base64 32
   ```

2. **Use environment-specific URLs:**
   - Development: `http://localhost:3000`
   - Staging: `https://staging.yourdomain.com`
   - Production: `https://yourdomain.com`

3. **Secure MongoDB connection:**
   - Use connection string with authentication
   - Enable network security
   - Use SSL/TLS in production

## Troubleshooting

### "NEXTAUTH_SECRET is not set" Error
- Ensure `.env.local` exists in project root
- Check that `NEXTAUTH_SECRET` is defined
- Restart your development server

### MongoDB Connection Failed
- Verify MongoDB is running
- Check connection string format
- Ensure network access is allowed

### Environment Variables Not Loading
- Restart development server after adding `.env.local`
- Check file permissions
- Verify file is in correct location

## Security Notes

- **Never commit `.env.local` to version control**
- **Use different secrets for each environment**
- **Rotate secrets regularly in production**
- **Limit database access permissions** 