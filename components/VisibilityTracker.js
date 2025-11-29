import { useState, useEffect } from 'react'

function useMetrics() {
  const [metrics, setMetrics] = useState({
    visibility: 12,
    searchability: 8,
    reach: 2400,
    mentions: 34,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        visibility: Math.min(100, prev.visibility + Math.random() * 2),
        searchability: Math.min(100, prev.searchability + Math.random() * 1.5),
        reach: prev.reach + Math.floor(Math.random() * 50),
        mentions: prev.mentions + (Math.random() > 0.7 ? 1 : 0),
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return metrics
}

export default function VisibilityTracker() {
  const metrics = useMetrics()

  return (
    <div className="w-full max-w-md mx-auto glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold">Market Visibility</h3>
        <div className="flex items-center gap-2">
          <div className="live-dot"></div>
          <span className="text-green-400 text-xs">Live Tracking</span>
        </div>
      </div>

      <div className="space-y-5">
        {/* Visibility Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Brand Visibility</span>
            <span className="text-orange-400 font-medium">{metrics.visibility.toFixed(0)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full transition-all duration-1000"
              style={{ width: `${metrics.visibility}%` }}
            />
          </div>
        </div>

        {/* Searchability Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Searchability Score</span>
            <span className="text-orange-400 font-medium">{metrics.searchability.toFixed(0)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-1000"
              style={{ width: `${metrics.searchability}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <div className="text-xl font-bold text-white">{metrics.reach.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Potential Reach</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <div className="text-xl font-bold text-white">{metrics.mentions}</div>
            <div className="text-xs text-gray-500">Organic Mentions</div>
          </div>
        </div>

        {/* Growth Indicator */}
        <div className="flex items-center justify-center gap-2 text-green-400 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span>+47% visibility this week</span>
        </div>
      </div>
    </div>
  )
}

export function VisibilityTrackerHorizontal() {
  const metrics = useMetrics()

  return (
    <div className="w-full glass rounded-2xl p-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Header */}
        <div className="flex items-center gap-3 lg:min-w-[180px]">
          <div className="flex items-center gap-2">
            <div className="live-dot"></div>
            <span className="text-green-400 text-xs font-medium">Live</span>
          </div>
          <h3 className="text-white font-semibold">Market Visibility</h3>
        </div>

        {/* Progress Bars */}
        <div className="flex-1 grid md:grid-cols-2 gap-4 lg:gap-8">
          {/* Visibility Bar */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Brand Visibility</span>
              <span className="text-orange-400 font-medium">{metrics.visibility.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full transition-all duration-1000"
                style={{ width: `${metrics.visibility}%` }}
              />
            </div>
          </div>

          {/* Searchability Bar */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Searchability Score</span>
              <span className="text-orange-400 font-medium">{metrics.searchability.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-1000"
                style={{ width: `${metrics.searchability}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 lg:gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{metrics.reach.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Potential Reach</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{metrics.mentions}</div>
            <div className="text-xs text-gray-500">Organic Mentions</div>
          </div>
          <div className="flex items-center gap-2 text-green-400 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span>+47%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
