import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/Navbar'
import TransactionForm from '@/components/TransactionForm'

export default async function AccountDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await getServerSession(authOptions)
  const { id } = await params

  if (!session) {
    redirect('/login')
  }

  const account = await prisma.account.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  if (!account || account.userId !== session.user.id) {
    redirect('/accounts')
  }

  const transactions = await prisma.transaction.findMany({
    where: {
      OR: [{ senderAccountId: id }, { receiverAccountId: id }],
    },
    include: {
      senderAccount: {
        select: {
          accountNumber: true,
        },
      },
      receiverAccount: {
        select: {
          accountNumber: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 20,
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Account Details</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Account Number</p>
                <p className="font-medium">{account.accountNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Account Type</p>
                <p className="font-medium">{account.accountType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Balance</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${account.balance.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Currency</p>
                <p className="font-medium">{account.currency}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span
                  className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    account.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {account.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Created</p>
                <p className="font-medium">
                  {new Date(account.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <TransactionForm accountId={id} accountNumber={account.accountNumber} />
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Transaction History</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {transactions.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500">
                No transactions yet
              </div>
            ) : (
              transactions.map((transaction) => {
                const isReceiver = transaction.receiverAccountId === id
                return (
                  <div
                    key={transaction.id}
                    className="px-6 py-4 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium capitalize">
                        {transaction.type.toLowerCase()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.description || 'No description'}
                      </p>
                      <p className="text-xs text-gray-400">
                        Ref: {transaction.reference}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(transaction.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold text-lg ${
                          isReceiver ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {isReceiver ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <p
                        className={`text-sm ${
                          transaction.status === 'COMPLETED'
                            ? 'text-green-600'
                            : 'text-yellow-600'
                        }`}
                      >
                        {transaction.status}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
