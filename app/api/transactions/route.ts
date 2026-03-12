import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(req.url)
    const accountId = searchParams.get('accountId')

    let whereClause: any = {
      OR: [
        { senderUserId: session.user.id },
        { receiverUserId: session.user.id },
      ]
    }

    if (accountId) {
      whereClause = {
        OR: [
          { senderAccountId: accountId },
          { receiverAccountId: accountId },
        ]
      }
    }

    const transactions = await prisma.transaction.findMany({
      where: whereClause,
      include: {
        senderAccount: {
          select: {
            accountNumber: true,
            accountType: true,
          }
        },
        receiverAccount: {
          select: {
            accountNumber: true,
            accountType: true,
          }
        },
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
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    return NextResponse.json(transactions)
  } catch (error) {
    console.error("Transactions fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { type, amount, accountId, receiverAccountNumber, description } = await req.json()

    if (!type || !amount || !accountId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: "Amount must be greater than 0" },
        { status: 400 }
      )
    }

    // Verify sender account belongs to user
    const senderAccount = await prisma.account.findUnique({
      where: { id: accountId }
    })

    if (!senderAccount || senderAccount.userId !== session.user.id) {
      return NextResponse.json(
        { error: "Invalid account" },
        { status: 400 }
      )
    }

    if (!senderAccount.isActive) {
      return NextResponse.json(
        { error: "Account is not active" },
        { status: 400 }
      )
    }

    let transaction

    if (type === "DEPOSIT") {
      // Process deposit
      transaction = await prisma.$transaction(async (tx) => {
        await tx.account.update({
          where: { id: accountId },
          data: { balance: { increment: amount } }
        })

        return await tx.transaction.create({
          data: {
            type: "DEPOSIT",
            amount,
            status: "COMPLETED",
            description,
            receiverAccountId: accountId,
            receiverUserId: session.user.id,
          }
        })
      })
    } else if (type === "WITHDRAWAL") {
      // Check sufficient balance
      if (senderAccount.balance < amount) {
        return NextResponse.json(
          { error: "Insufficient balance" },
          { status: 400 }
        )
      }

      // Process withdrawal
      transaction = await prisma.$transaction(async (tx) => {
        await tx.account.update({
          where: { id: accountId },
          data: { balance: { decrement: amount } }
        })

        return await tx.transaction.create({
          data: {
            type: "WITHDRAWAL",
            amount,
            status: "COMPLETED",
            description,
            senderAccountId: accountId,
            senderUserId: session.user.id,
          }
        })
      })
    } else if (type === "TRANSFER") {
      if (!receiverAccountNumber) {
        return NextResponse.json(
          { error: "Receiver account number is required" },
          { status: 400 }
        )
      }

      // Find receiver account
      const receiverAccount = await prisma.account.findUnique({
        where: { accountNumber: receiverAccountNumber }
      })

      if (!receiverAccount) {
        return NextResponse.json(
          { error: "Receiver account not found" },
          { status: 404 }
        )
      }

      if (!receiverAccount.isActive) {
        return NextResponse.json(
          { error: "Receiver account is not active" },
          { status: 400 }
        )
      }

      if (senderAccount.balance < amount) {
        return NextResponse.json(
          { error: "Insufficient balance" },
          { status: 400 }
        )
      }

      // Process transfer
      transaction = await prisma.$transaction(async (tx) => {
        await tx.account.update({
          where: { id: accountId },
          data: { balance: { decrement: amount } }
        })

        await tx.account.update({
          where: { id: receiverAccount.id },
          data: { balance: { increment: amount } }
        })

        return await tx.transaction.create({
          data: {
            type: "TRANSFER",
            amount,
            status: "COMPLETED",
            description,
            senderAccountId: accountId,
            receiverAccountId: receiverAccount.id,
            senderUserId: session.user.id,
            receiverUserId: receiverAccount.userId,
          }
        })
      })
    } else {
      return NextResponse.json(
        { error: "Invalid transaction type" },
        { status: 400 }
      )
    }

    return NextResponse.json(transaction, { status: 201 })
  } catch (error) {
    console.error("Transaction error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
