'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

export default function NewAccountPage() {
  const router = useRouter()
  const [accountType, setAccountType] = useState('SAVINGS')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ accountType }),
      })

      if (response.ok) {
        router.push('/accounts')
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to create account')
      }
    } catch (error) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Open New Account</h1>

        <div className="bg-white rounded-lg shadow-md p-8">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Account Type</label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="SAVINGS">Savings Account</option>
                <option value="CHECKING">Checking Account</option>
                <option value="BUSINESS">Business Account</option>
              </select>
            </div>

            <div className="mb-6 p-4 bg-blue-50 rounded-md">
              <h3 className="font-medium mb-2">Account Benefits:</h3>
              {accountType === 'SAVINGS' && (
                <ul className="text-sm text-gray-700 list-disc list-inside">
                  <li>Higher interest rates</li>
                  <li>Safe storage for your money</li>
                  <li>Easy transfers</li>
                </ul>
              )}
              {accountType === 'CHECKING' && (
                <ul className="text-sm text-gray-700 list-disc list-inside">
                  <li>Unlimited transactions</li>
                  <li>Debit card access</li>
                  <li>Direct deposit</li>
                </ul>
              )}
              {accountType === 'BUSINESS' && (
                <ul className="text-sm text-gray-700 list-disc list-inside">
                  <li>Business transaction tools</li>
                  <li>Higher transaction limits</li>
                  <li>Business reporting</li>
                </ul>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? 'Creating...' : 'Open Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
