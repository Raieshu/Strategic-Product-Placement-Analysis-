# 🚀 Quick Start Guide - Banking Enterprise System

## Prerequisites
- Node.js 18+ installed
- Neon DB account (free tier available)

## 5-Minute Setup

### Step 1: Get Your Neon Database
1. Visit [https://console.neon.tech/](https://console.neon.tech/)
2. Sign up (free) or log in
3. Create a new project
4. Copy your connection string (it looks like: `postgresql://username:password@ep-xxx.region.neon.tech/dbname?sslmode=require`)

### Step 2: Configure Environment
1. Open the `.env` file in the project root
2. Replace `DATABASE_URL` with your Neon connection string
3. Generate a secret key:
   ```bash
   openssl rand -base64 32
   ```
4. Replace `NEXTAUTH_SECRET` with the generated key

### Step 3: Initialize Database
```bash
npm run db:generate
npm run db:migrate
```

### Step 4: (Optional) Add Sample Data
```bash
npm run db:seed
```

This creates:
- **Admin Account**: admin@bank.com / admin123
- **Test User**: user@example.com / user123

### Step 5: Start the Application
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## First Steps After Setup

1. **Register a new account** or use seeded credentials
2. **Create your first bank account** (Savings/Checking/Business)
3. **Make a deposit** to add funds
4. **Try a transfer** between accounts

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:studio    # Open database viewer
npm run db:seed      # Seed database with sample data
```

## Default Credentials (if you ran seed)

### Admin User
- Email: `admin@bank.com`
- Password: `admin123`
- Access: Full admin dashboard

### Test User
- Email: `user@example.com`
- Password: `user123`
- Accounts: Savings ($5,000) & Checking ($2,500)

## Features Overview

✅ User Registration & Authentication
✅ Multiple Account Types (Savings, Checking, Business)
✅ Deposits & Withdrawals
✅ Account-to-Account Transfers
✅ Transaction History
✅ Admin Dashboard with System Statistics
✅ Real-time Balance Updates

## Troubleshooting

### Database Connection Failed
- Verify your DATABASE_URL in .env
- Ensure you copied the complete connection string from Neon
- Check that `?sslmode=require` is at the end of the URL

### NextAuth Error
- Verify NEXTAUTH_SECRET is set in .env
- Make sure NEXTAUTH_URL matches your current URL (http://localhost:3000 for dev)

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or run on different port
npm run dev -- -p 3001
```

## Need Help?

- Read the full [README.md](README.md) for detailed documentation
- Check [Prisma Studio](http://localhost:5555) to view your database
- Review API endpoints in the README

## Next Steps

1. Create your own user account
2. Open multiple accounts
3. Test transactions
4. Explore the admin panel (if admin)
5. Customize the UI to your needs

Happy Banking! 🏦
