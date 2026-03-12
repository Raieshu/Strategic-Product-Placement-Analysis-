# 🚀 SETUP INSTRUCTIONS

## Complete Setup Guide for Banking Enterprise System

### Prerequisites Checklist
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Git installed (optional)
- [ ] Neon DB account (free tier: https://console.neon.tech/)

---

## Step-by-Step Setup

### 1️⃣ Database Setup (Neon DB)

1. **Create Neon Account**
   - Go to https://console.neon.tech/
   - Sign up with email or GitHub
   - Verify your email

2. **Create Database Project**
   - Click "Create Project"
   - Choose a name (e.g., "banking-system")
   - Select region closest to you
   - Click "Create"

3. **Get Connection String**
   - Go to Dashboard
   - Click on "Connection Details"
   - Copy the connection string
   - It looks like: `postgresql://username:password@ep-xxx-xxx.region.neon.tech/dbname?sslmode=require`

### 2️⃣ Environment Configuration

1. **Update .env file**
   ```bash
   # Open .env file in your editor
   nano .env  # or use your preferred editor
   ```

2. **Add your Neon Database URL**
   ```env
   DATABASE_URL="postgresql://your-user:your-password@your-host.neon.tech/your-db?sslmode=require"
   ```

3. **Generate NextAuth Secret**
   ```bash
   openssl rand -base64 32
   ```
   Copy the output and add it to .env:
   ```env
   NEXTAUTH_SECRET="paste-your-generated-secret-here"
   ```

4. **Verify .env file**
   Your .env should look like:
   ```env
   DATABASE_URL="postgresql://username:password@ep-xxx.region.neon.tech/dbname?sslmode=require"
   NEXTAUTH_SECRET="your-actual-secret-key-32-chars-long"
   NEXTAUTH_URL="http://localhost:3000"
   ```

### 3️⃣ Install Dependencies

```bash
npm install
```

This installs:
- Next.js 16
- React 19
- Prisma ORM
- NextAuth.js
- bcryptjs (password hashing)
- Tailwind CSS
- TypeScript dependencies
- And more...

### 4️⃣ Initialize Database

1. **Generate Prisma Client**
   ```bash
   npm run db:generate
   ```
   This creates type-safe database client.

2. **Run Database Migrations**
   ```bash
   npm run db:migrate
   ```
   When prompted for migration name, enter: `init`
   
   This creates:
   - User table
   - Account table
   - Transaction table
   - Session table

3. **Seed Database (Optional but Recommended)**
   ```bash
   npm run db:seed
   ```
   
   This creates test accounts:
   - Admin: admin@bank.com / admin123
   - User: user@example.com / user123

### 5️⃣ Start Development Server

```bash
npm run dev
```

Expected output:
```
▲ Next.js 16.0.3
- Local:        http://localhost:3000
- Environment:  development

✓ Ready in 2.5s
```

### 6️⃣ Verify Installation

1. Open browser: http://localhost:3000
2. You should be redirected to login page
3. Try logging in with seeded credentials or register new account

---

## Alternative: Quick Setup Script

If you prefer automated setup:

```bash
./setup.sh
```

This script will:
1. Check for .env file
2. Install dependencies
3. Generate Prisma client
4. Run migrations
5. Prompt you to seed database

---

## Verification Checklist

After setup, verify:

- [ ] App loads at http://localhost:3000
- [ ] Login page is visible
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Dashboard loads after login
- [ ] Can create new account
- [ ] Can make deposit
- [ ] Can make transfer (if 2+ accounts)

---

## Common Issues & Solutions

### Issue: Database Connection Failed
**Symptoms**: Error connecting to database, migration fails

**Solutions**:
1. Verify DATABASE_URL is correct
2. Check you copied full connection string from Neon
3. Ensure `?sslmode=require` is at the end
4. Test connection in Neon console
5. Check your IP isn't blocked (Neon allows all by default)

### Issue: NextAuth Error
**Symptoms**: "Invalid secret" or session errors

**Solutions**:
1. Verify NEXTAUTH_SECRET is set in .env
2. Must be at least 32 characters
3. No spaces or special characters that need escaping
4. Restart dev server after changing .env

### Issue: Port 3000 Already in Use
**Symptoms**: Error binding to port 3000

**Solutions**:
```bash
# Option 1: Kill process on port 3000
npx kill-port 3000

# Option 2: Use different port
npm run dev -- -p 3001
```

### Issue: Prisma Client Not Generated
**Symptoms**: Cannot find module '@prisma/client'

**Solutions**:
```bash
npm run db:generate
```

### Issue: Migration Failed
**Symptoms**: Error during prisma migrate

**Solutions**:
```bash
# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Then run migration again
npm run db:migrate
```

---

## Database Management Commands

```bash
# View database in browser
npm run db:studio
# Opens Prisma Studio at http://localhost:5555

# Create new migration
npx prisma migrate dev --name description_of_changes

# Reset database (deletes all data!)
npx prisma migrate reset

# Format Prisma schema
npx prisma format

# Validate schema
npx prisma validate
```

---

## Development Commands

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

---

## Testing Your Setup

### Test 1: User Registration
1. Go to http://localhost:3000/register
2. Fill in form with test data
3. Submit registration
4. Should redirect to login

### Test 2: User Login
1. Go to http://localhost:3000/login
2. Enter credentials
3. Should redirect to dashboard

### Test 3: Create Account
1. Navigate to Accounts page
2. Click "Open New Account"
3. Select account type
4. Should create successfully

### Test 4: Make Transaction
1. Go to account details
2. Make a deposit
3. Balance should update
4. Transaction should appear in history

### Test 5: Admin Access (if seeded)
1. Login as admin@bank.com / admin123
2. Navigate to Admin page
3. Should see system statistics

---

## Next Steps After Setup

1. **Explore the application**
   - Create multiple accounts
   - Test different transaction types
   - View transaction history

2. **Customize**
   - Update branding in components
   - Modify account types
   - Add custom features

3. **Deploy** (when ready)
   - See DEPLOYMENT.md (if available)
   - Recommended: Vercel + Neon DB

4. **Learn More**
   - Read README.md for full documentation
   - Check PROJECT_INFO.md for architecture details
   - Review code comments in source files

---

## Getting Help

If you encounter issues:

1. Check this guide's "Common Issues" section
2. Review error messages carefully
3. Check browser console for errors (F12)
4. Check terminal for server errors
5. Verify .env file is properly configured
6. Try restarting the dev server

---

## Success! 🎉

If you've completed all steps:
- ✅ Database is connected
- ✅ Application is running
- ✅ You can login and use features
- ✅ Ready for development

**Welcome to your Banking Enterprise System!**

---

Last Updated: November 2025
