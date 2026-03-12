# Banking Enterprise SystemThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



A modern banking enterprise system built with Next.js, TypeScript, PostgreSQL (Neon DB), and Prisma.## Getting Started



## FeaturesFirst, run the development server:



- **User Authentication**: Secure login and registration with NextAuth.js```bash

- **Account Management**: Create and manage multiple account types (Savings, Checking, Business)npm run dev

- **Transactions**: Support for deposits, withdrawals, and transfers# or

- **Transaction History**: Complete audit trail of all transactionsyarn dev

- **Admin Dashboard**: System-wide statistics and monitoring# or

- **Real-time Balance Updates**: Instant balance updates after transactionspnpm dev

- **Secure**: Password hashing with bcrypt, JWT sessions# or

bun dev

## Tech Stack```



- **Frontend**: Next.js 14+, TypeScript, Tailwind CSSOpen [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- **Backend**: Next.js API Routes

- **Database**: PostgreSQL (Neon DB)You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **ORM**: Prisma

- **Authentication**: NextAuth.jsThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- **Styling**: Tailwind CSS

## Learn More

## Prerequisites

To learn more about Next.js, take a look at the following resources:

- Node.js 18+ installed

- PostgreSQL database (Neon DB account)- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

- npm or yarn- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.



## Setup InstructionsYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!



### 1. Install Dependencies## Deploy on Vercel



```bashThe easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

npm install

```Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database URL from Neon DB
# Format: postgresql://username:password@host/database?sslmode=require
DATABASE_URL="your-neon-db-connection-string"

# NextAuth Configuration
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

To generate a secure NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### 3. Set up Neon Database

1. Go to [Neon Console](https://console.neon.tech/)
2. Create a new project
3. Copy the connection string
4. Add it to your `.env` file as `DATABASE_URL`

### 4. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Creating an Admin User

After registration, you can manually update a user to have admin privileges:

```bash
npx prisma studio
```

In Prisma Studio:
1. Navigate to the `User` table
2. Find your user
3. Change the `role` field from `USER` to `ADMIN`
4. Save changes

## Features Overview

### User Features
- **Registration**: Create a new account with email and password
- **Login**: Secure authentication with NextAuth.js
- **Dashboard**: View account balances and recent transactions
- **Account Management**: Create multiple accounts (Savings, Checking, Business)
- **Transactions**: 
  - Deposit money into accounts
  - Withdraw money from accounts
  - Transfer money between accounts
- **Transaction History**: View all past transactions with details

### Admin Features
- **System Statistics**: View total users, accounts, transactions, and balances
- **User Management**: View all registered users
- **Transaction Monitoring**: Monitor all system transactions

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth.js authentication

### Accounts
- `GET /api/accounts` - Get user's accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts/[id]` - Get account details
- `PATCH /api/accounts/[id]` - Update account status

### Transactions
- `GET /api/transactions` - Get user's transactions
- `POST /api/transactions` - Create new transaction

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/users` - Get all users

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Security Features

- Password hashing with bcrypt
- JWT-based session management
- Protected API routes with authentication
- Role-based access control (User/Admin)
- Transaction validation and authorization
- SQL injection prevention with Prisma

## License

MIT
