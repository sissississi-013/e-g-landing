import { useState } from 'react'
import { EggIcon } from './GooseLogo'

export default function WaitlistForm({ variant = 'default' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      setStatus('error')
      setMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'You\'re on the list!')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Connection error. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className={`${variant === 'hero' ? 'text-center' : ''}`}>
        <div className="inline-flex items-center gap-3 bg-green-500/20 border border-green-500/30 rounded-2xl px-6 py-4">
          <div className="w-10 h-10 bg-green-500/30 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="text-left">
            <p className="text-green-400 font-semibold">You're on the waitlist!</p>
            <p className="text-green-300/70 text-sm">We'll notify you when we launch.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`${variant === 'hero' ? 'max-w-md mx-auto' : 'max-w-sm'}`}>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === 'error') setStatus('idle')
            }}
            placeholder="Enter your email"
            className={`w-full px-5 py-4 bg-white/10 border ${
              status === 'error' ? 'border-red-500/50' : 'border-white/20'
            } rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all`}
            disabled={status === 'loading'}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          {status === 'loading' ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Joining...</span>
            </>
          ) : (
            <>
              <EggIcon className="w-5 h-5" />
              <span>Join Waitlist</span>
            </>
          )}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-red-400 text-sm mt-2">{message}</p>
      )}
      <p className="text-gray-500 text-xs mt-3 text-center sm:text-left">
        Join 2,400+ marketers waiting for launch. No spam, ever.
      </p>
    </form>
  )
}
