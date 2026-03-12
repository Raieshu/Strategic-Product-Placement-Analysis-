import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set')
}
    
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bank.com' },
    update: {},
    create: {
      email: 'admin@bank.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
      phone: '+1234567890',
      address: '123 Admin St, Banking City',
    },
  })
  console.log('✅ Admin user created:', admin.email)

  // Create test user
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'John Doe',
      password: userPassword,
      role: 'USER',
      phone: '+1987654321',
      address: '456 User Ave, Client Town',
    },
  })
  console.log('✅ Test user created:', user.email)

  // Create accounts for test user
  const savingsAccount = await prisma.account.create({
    data: {
      accountNumber: `ACC${Date.now()}001`,
      accountType: 'SAVINGS',
      userId: user.id,
      balance: 5000.00,
    },
  })
  console.log('✅ Savings account created:', savingsAccount.accountNumber)

  const checkingAccount = await prisma.account.create({
    data: {
      accountNumber: `ACC${Date.now()}002`,
      accountType: 'CHECKING',
      userId: user.id,
      balance: 2500.00,
    },
  })
  console.log('✅ Checking account created:', checkingAccount.accountNumber)

  // Create sample transactions
  await prisma.transaction.create({
    data: {
      type: 'DEPOSIT',
      amount: 5000.00,
      status: 'COMPLETED',
      description: 'Initial deposit',
      receiverAccountId: savingsAccount.id,
      receiverUserId: user.id,
    },
  })

  await prisma.transaction.create({
    data: {
      type: 'DEPOSIT',
      amount: 2500.00,
      status: 'COMPLETED',
      description: 'Initial deposit',
      receiverAccountId: checkingAccount.id,
      receiverUserId: user.id,
    },
  })
  console.log('✅ Sample transactions created')

  console.log('\n🎉 Seed completed successfully!')
  console.log('\n📝 Login credentials:')
  console.log('Admin:')
  console.log('  Email: admin@bank.com')
  console.log('  Password: admin123')
  console.log('\nTest User:')
  console.log('  Email: user@example.com')
  console.log('  Password: user123\n')
}

main()
  .then(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e)
    await prisma.$disconnect()
    await pool.end()
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
