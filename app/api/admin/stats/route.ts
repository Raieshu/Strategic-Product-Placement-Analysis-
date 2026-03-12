import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const [totalUsers, totalAccounts, totalTransactions, recentTransactions] = await Promise.all([
      prisma.user.count(),
      prisma.account.count(),
      prisma.transaction.count(),
      prisma.transaction.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          senderUser: {
            select: {
              name: true,
              email: true,
            }
          },
          receiverUser: {
            select: {
              name: true,
              email: true,
            }
          },
          senderAccount: {
            select: {
              accountNumber: true,
            }
          },
          receiverAccount: {
            select: {
              accountNumber: true,
            }
          }
        }
      })
    ])

    const totalBalance = await prisma.account.aggregate({
      _sum: {
        balance: true
      }
    })

    return NextResponse.json({
      totalUsers,
      totalAccounts,
      totalTransactions,
      totalBalance: totalBalance._sum.balance || 0,
      recentTransactions
    })
  } catch (error) {
    console.error("Admin stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
