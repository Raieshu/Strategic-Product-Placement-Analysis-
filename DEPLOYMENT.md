# Deploying SecureBank to Vercel

## Prerequisites
- Vercel account (sign up at https://vercel.com)
- GitHub repository (optional but recommended)
- Neon DB database (already configured)

## Deployment Steps

### Option 1: Deploy via Vercel CLI (Fastest)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   cd /home/abhilash/codespace/eshusproject
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **securebank** (or your preferred name)
   - Directory? **./** (press Enter)
   - Override settings? **N**

5. **Set Environment Variables** (after first deploy)
   ```bash
   # Set DATABASE_URL
   vercel env add DATABASE_URL
   # Paste your Neon DB connection string when prompted
   
   # Generate and set NEXTAUTH_SECRET
   openssl rand -base64 32
   vercel env add NEXTAUTH_SECRET
   # Paste the generated secret
   
   # Set NEXTAUTH_URL (will be your production URL)
   vercel env add NEXTAUTH_URL
   # Enter: https://your-project.vercel.app
   ```

6. **Deploy again to use environment variables**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard (Recommended)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - SecureBank application"
   git branch -M main
   git remote add origin https://github.com/yourusername/securebank.git
   git push -u origin main
   ```

2. **Import to Vercel:**
   - Go to https://vercel.com/dashboard
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables:**
   Before deploying, add these environment variables:
   
   - `DATABASE_URL`: Your Neon DB connection string
     ```
     postgresql://neondb_owner:npg_kjrVBxq82ptd@ep-sweet-unit-ah5dioka-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
     ```
   
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
     ```bash
     # Run this command to generate:
     openssl rand -base64 32
     ```
   
   - `NEXTAUTH_URL`: Your production URL (Vercel will provide this)
     ```
     https://your-project.vercel.app
     ```

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live!

### Option 3: Quick Deploy (Without Git)

1. **Run these commands:**
   ```bash
   cd /home/abhilash/codespace/eshusproject
   npm install -g vercel
   vercel login
   vercel
   ```

2. **After first deployment, set environment variables:**
   ```bash
   # Set all environment variables
   vercel env add DATABASE_URL production
   # Paste: postgresql://neondb_owner:npg_kjrVBxq82ptd@ep-sweet-unit-ah5dioka-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
   
   vercel env add NEXTAUTH_SECRET production
   # Generate and paste: openssl rand -base64 32
   
   vercel env add NEXTAUTH_URL production
   # Paste your Vercel URL (e.g., https://securebank-xyz.vercel.app)
   ```

3. **Deploy to production:**
   ```bash
   vercel --prod
   ```

## Post-Deployment Steps

### 1. Update NEXTAUTH_URL
After deployment, update the `NEXTAUTH_URL` environment variable with your actual Vercel URL:
```bash
vercel env rm NEXTAUTH_URL production
vercel env add NEXTAUTH_URL production
# Enter: https://your-actual-project.vercel.app
vercel --prod
```

### 2. Test Your Application
- Visit your Vercel URL
- Try logging in with demo accounts:
  - Admin: `admin@bank.com` / `admin123`
  - User: `user@example.com` / `user123`

### 3. Create New Users
- Test the registration flow
- Create accounts and transactions

## Important Notes

### Database
- Your Neon DB is already configured and has seed data
- No need to run migrations on Vercel (database is ready)
- Connection pooling is enabled via Neon's pooler URL

### Build Configuration
The project includes:
- ✅ Prisma generate in build script
- ✅ Next.js optimized for production
- ✅ Environment variables configured
- ✅ Turbopack for faster builds

### Security
- ✅ Change `NEXTAUTH_SECRET` to a secure random string
- ✅ Never commit `.env` file to git
- ✅ Use Vercel's environment variable encryption

### Performance
- ✅ Serverless functions auto-scale
- ✅ Edge caching enabled
- ✅ Connection pooling via Neon
- ✅ Optimized images and assets

## Troubleshooting

### Build Fails
- Check environment variables are set correctly
- Ensure DATABASE_URL includes `?sslmode=require`
- Verify all dependencies are in `package.json`

### Database Connection Issues
- Use the pooler connection string from Neon (includes `-pooler`)
- Ensure `sslmode=require` is in the connection string
- Check Neon DB is not paused

### NextAuth Errors
- Verify `NEXTAUTH_SECRET` is set
- Ensure `NEXTAUTH_URL` matches your Vercel domain
- Check callback URLs are correct

## Vercel CLI Commands Reference

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Check environment variables
vercel env ls

# Pull environment variables locally
vercel env pull .env.local

# Remove deployment
vercel rm [deployment-url]
```

## Success! 🎉

Once deployed, your SecureBank application will be:
- ✅ Live at your Vercel URL
- ✅ Auto-deployed on every git push (if using GitHub)
- ✅ Automatically scaled based on traffic
- ✅ Secured with HTTPS
- ✅ Monitored with Vercel Analytics

Visit your app and start banking! 🏦
