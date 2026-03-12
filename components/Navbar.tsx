'use client'

import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg border-b border-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-2xl font-bold text-blue-600">B</span>
              </div>
              <span className="text-xl font-bold text-white hidden sm:block">
                SecureBank
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-1">
            <Link
              href="/dashboard"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/dashboard')
                  ? 'bg-white text-blue-700 shadow-md'
                  : 'text-blue-50 hover:bg-blue-500 hover:text-white'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/accounts"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/accounts')
                  ? 'bg-white text-blue-700 shadow-md'
                  : 'text-blue-50 hover:bg-blue-500 hover:text-white'
              }`}
            >
              Accounts
            </Link>
            <Link
              href="/transactions"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/transactions')
                  ? 'bg-white text-blue-700 shadow-md'
                  : 'text-blue-50 hover:bg-blue-500 hover:text-white'
              }`}
            >
              Transactions
            </Link>
            {session?.user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/admin')
                    ? 'bg-white text-blue-700 shadow-md'
                    : 'text-blue-50 hover:bg-blue-500 hover:text-white'
                }`}
              >
                Admin
              </Link>
            )}
            <div className="border-l border-blue-500 ml-3 pl-4 flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {session?.user?.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-blue-50 font-medium">{session?.user?.name}</span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="px-4 py-2 bg-white text-blue-700 rounded-lg hover:bg-blue-50 text-sm font-medium transition-all shadow-md hover:shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
