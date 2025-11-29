import { useState, useEffect } from 'react'
import { GooseHead } from './GooseLogo'

const redditPosts = [
  {
    subreddit: "r/marketing",
    title: "Struggling to get engagement on social media. Any tips?",
    author: "u/startup_founder",
    upvotes: 234,
  },
  {
    subreddit: "r/smallbusiness",
    title: "How do you guys handle marketing with a small team?",
    author: "u/solopreneur_mike",
    upvotes: 189,
  },
  {
    subreddit: "r/Entrepreneur",
    title: "What's working for customer acquisition in 2024?",
    author: "u/growth_hacker",
    upvotes: 412,
  },
]

const gooseResponses = [
  "I've been using AI agents for this exact problem! They monitor conversations 24/7 and engage naturally. Way better than scheduling posts that no one sees. Check out automated engagement tools - game changer for small teams.",
  "Honestly, the key is being present where your customers already talk. I use an AI that finds relevant conversations and responds authentically. No more shouting into the void with scheduled content!",
  "The secret is contextual marketing - engaging in real conversations where people are actually asking for solutions. Manual posting is dead. AI-powered engagement is how the smart founders are doing it now.",
]

export default function LiveDemo() {
  const [currentPostIndex, setCurrentPostIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [phase, setPhase] = useState('scanning') // scanning, found, typing, posted
  const [scanProgress, setScanProgress] = useState(0)

  useEffect(() => {
    const runDemo = async () => {
      // Scanning phase
      setPhase('scanning')
      setDisplayedText('')
      setScanProgress(0)

      for (let i = 0; i <= 100; i += 5) {
        await new Promise(r => setTimeout(r, 50))
        setScanProgress(i)
      }

      // Found phase
      setPhase('found')
      await new Promise(r => setTimeout(r, 1000))

      // Typing phase
      setPhase('typing')
      setIsTyping(true)
      const response = gooseResponses[currentPostIndex % gooseResponses.length]

      for (let i = 0; i <= response.length; i++) {
        await new Promise(r => setTimeout(r, 30))
        setDisplayedText(response.slice(0, i))
      }

      setIsTyping(false)
      setPhase('posted')

      // Wait and restart
      await new Promise(r => setTimeout(r, 3000))
      setCurrentPostIndex(prev => (prev + 1) % redditPosts.length)
    }

    runDemo()
  }, [currentPostIndex])

  const currentPost = redditPosts[currentPostIndex]

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Demo Container */}
      <div className="glass rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600/20 to-orange-500/10 px-6 py-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GooseHead className="w-8 h-8" />
              <div>
                <span className="text-white font-semibold">MarketingGoose</span>
                <span className="text-orange-400 text-sm ml-2">Active</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="live-dot"></div>
              <span className="text-green-400 text-sm font-medium">LIVE</span>
            </div>
          </div>
        </div>

        {/* Demo Content */}
        <div className="p-6 space-y-4">
          {/* Status Bar */}
          <div className="flex items-center gap-4 text-sm">
            <span className={`px-3 py-1 rounded-full ${
              phase === 'scanning' ? 'bg-blue-500/20 text-blue-400' :
              phase === 'found' ? 'bg-yellow-500/20 text-yellow-400' :
              phase === 'typing' ? 'bg-orange-500/20 text-orange-400' :
              'bg-green-500/20 text-green-400'
            }`}>
              {phase === 'scanning' && `Scanning Reddit... ${scanProgress}%`}
              {phase === 'found' && 'Relevant post found!'}
              {phase === 'typing' && 'Crafting response...'}
              {phase === 'posted' && 'Response posted!'}
            </span>
          </div>

          {/* Reddit Post Preview */}
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <span className="text-orange-400 font-medium">{currentPost.subreddit}</span>
              <span>•</span>
              <span>{currentPost.author}</span>
              <span>•</span>
              <span>{currentPost.upvotes} upvotes</span>
            </div>
            <h4 className="text-white font-medium">{currentPost.title}</h4>
          </div>

          {/* Goose Response - Fixed height container to prevent layout shift */}
          <div className="min-h-[140px]">
            {(phase === 'typing' || phase === 'posted') ? (
              <div className="bg-orange-500/10 rounded-xl p-4 border border-orange-500/30">
                <div className="flex items-start gap-3">
                  <GooseHead className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-orange-400 font-medium text-sm">MarketingGoose</span>
                      <span className="text-xs text-gray-500">just now</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {displayedText}
                      {isTyping && <span className="inline-block w-2 h-4 bg-orange-400 ml-1 animate-pulse"></span>}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 rounded-xl p-4 border border-white/10 border-dashed flex items-center justify-center min-h-[120px]">
                <span className="text-gray-500 text-sm">
                  {phase === 'scanning' ? 'Searching for relevant conversations...' : 'Preparing response...'}
                </span>
              </div>
            )}</div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">847</div>
              <div className="text-xs text-gray-500">Posts Found Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">156</div>
              <div className="text-xs text-gray-500">Engagements Made</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">23</div>
              <div className="text-xs text-gray-500">Leads Generated</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
