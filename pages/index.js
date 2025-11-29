import { useState, useEffect } from 'react'
import Head from 'next/head'
import GooseLogo, { EggIcon, GooseHead } from '../components/GooseLogo'
import LiveDemo from '../components/LiveDemo'
import VisibilityTracker, { VisibilityTrackerHorizontal } from '../components/VisibilityTracker'
import WaitlistForm from '../components/WaitlistForm'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Head>
        <title>Egg&Geese - AI-Powered Vibe Marketing</title>
        <meta name="description" content="Stop wasting hours on social media. Deploy AI agents that find and engage with your perfect audience authentically." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : ''}`}>
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GooseLogo className="w-10 h-10" />
                <span className="text-xl font-bold text-white">Egg&Geese</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">How It Works</a>
                <a href="#roadmap" className="text-gray-400 hover:text-white transition-colors">Roadmap</a>
              </div>
              <a href="#waitlist" className="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white font-medium rounded-lg transition-colors">
                Join Waitlist
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-12 px-6 relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl"></div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left: Copy */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6">
                  <div className="live-dot"></div>
                  <span className="text-orange-400 text-sm font-medium">Now in Private Beta</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Marketing that{' '}
                  <span className="gradient-text">actually connects</span>
                </h1>

                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Deploy AI geese that find real conversations, engage authentically, and bring your product to people who actually need it. No spam. No bots. Just genuine connections.
                </p>

                <div id="waitlist" className="mb-8">
                  <WaitlistForm variant="hero" />
                </div>

                {/* Social Proof */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>4.9/5 from early users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400 font-semibold">2,400+</span>
                    <span>on waitlist</span>
                  </div>
                </div>
              </div>

              {/* Right: Live Demo - aligned with top of text */}
              <div className="lg:pt-0">
                <LiveDemo />
              </div>
            </div>

            {/* Market Visibility - Full width horizontal section below */}
            <div className="mt-12">
              <VisibilityTrackerHorizontal />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-6 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard number="73%" label="Higher engagement than scheduled posts" />
              <StatCard number="24/7" label="Always-on presence across timezones" />
              <StatCard number="10x" label="More organic reach through conversations" />
              <StatCard number="89%" label="Time saved on social media management" />
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Traditional marketing is broken
            </h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Official accounts posting promotional content? Nobody cares. Scheduled tweets shouting into the void? Waste of time.
              Real marketing happens in real conversations, where real people are actually looking for solutions.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-6 text-left border-red-500/20 bg-red-500/5">
                <div className="text-red-400 font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  The Old Way
                </div>
                <ul className="space-y-2 text-gray-400">
                  <li>Scheduled posts that get 3 likes</li>
                  <li>Paid ads people scroll past</li>
                  <li>Generic content nobody reads</li>
                  <li>Hours wasted on social media</li>
                </ul>
              </div>

              <div className="glass rounded-2xl p-6 text-left border-green-500/20 bg-green-500/5">
                <div className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  The Egg&Geese Way
                </div>
                <ul className="space-y-2 text-gray-400">
                  <li>Join conversations people started</li>
                  <li>Be helpful where help is needed</li>
                  <li>Build trust through authenticity</li>
                  <li>AI handles it while you sleep</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 bg-gradient-to-b from-transparent via-orange-950/10 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Your personal marketing flock
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Create AI geese with distinct personalities that match your brand and audience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard
                icon={<GooseHead className="w-8 h-8" />}
                title="Custom Personas"
                description="Create a TechGoose for developer communities, a MommyGoose for parenting forums, or any persona that resonates with your audience."
              />
              <FeatureCard
                icon={
                  <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
                title="Smart Discovery"
                description="AI scans Reddit, Twitter, and forums to find conversations where your product is genuinely relevant and helpful."
              />
              <FeatureCard
                icon={
                  <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                }
                title="Authentic Engagement"
                description="Responses that sound human because they understand context, tone, and nuance. No robotic copy-paste."
              />
              <FeatureCard
                icon={
                  <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                }
                title="Learning Analytics"
                description="Track what works. Your geese learn which content resonates and evolve their approach over time."
              />
              <FeatureCard
                icon={
                  <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                title="24/7 Presence"
                description="Your marketing never sleeps. Engage with every timezone, every conversation, around the clock."
              />
              <FeatureCard
                icon={<EggIcon className="w-8 h-8" />}
                title="Egg Tracking"
                description="Monitor every post, comment, and engagement. See real metrics on visibility, reach, and conversions."
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Three steps to marketing freedom
              </h2>
              <p className="text-xl text-gray-400">
                From setup to results in minutes, not weeks.
              </p>
            </div>

            <div className="space-y-8">
              <StepCard
                number="1"
                title="Create Your Goose"
                description="Upload your product URL or files. Our AI automatically extracts key information, understands your value proposition, and learns your brand voice. Define a persona that matches your target audience."
                detail="Example: Create a 'TechSavvyGoose' for developer forums who speaks in technical terms and understands coding challenges."
              />
              <StepCard
                number="2"
                title="Watch It Lay Eggs"
                description="Your goose scans Reddit, Twitter, and other platforms for relevant conversations. When someone asks about a problem your product solves, your goose crafts a helpful, contextual response."
                detail="Example: Someone on r/skincare asks about oily hair solutions. Your goose shares genuine advice and naturally mentions your shampoo as something that worked."
              />
              <StepCard
                number="3"
                title="See Results Hatch"
                description="Track every engagement in your Eggs dashboard. See which posts gained traction, which responses drove traffic, and how your visibility is growing. The AI learns and improves with every interaction."
                detail="Example: Watch your brand mentions grow 340% as your geese build authentic presence in communities that matter."
              />
            </div>
          </div>
        </section>

        {/* Product Roadmap */}
        <section id="roadmap" className="py-20 px-6 bg-gradient-to-b from-transparent via-orange-950/10 to-transparent">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Your journey with Egg&Geese
              </h2>
              <p className="text-xl text-gray-400">
                Here's how you'll use the product once you're in.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <RoadmapCard
                icon={
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                }
                title="Home"
                description="Your dashboard with real-time overview of all marketing activities, top-performing content, and quick stats."
              />
              <RoadmapCard
                icon={
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                }
                title="Products"
                description="Upload URLs, files, or describe your products. AI extracts and organizes all the info your geese need to market effectively."
              />
              <RoadmapCard
                icon={<GooseHead className="w-6 h-6" />}
                title="Geese"
                description="Create and manage your AI agents. Set personas, assign products, and chat with them in natural language to guide their strategy."
              />
              <RoadmapCard
                icon={<EggIcon className="w-6 h-6" />}
                title="Eggs"
                description="Track all posts and engagements. See metrics, analyze what's working, and watch your AI learn to create viral content."
              />
            </div>
          </div>
        </section>

        {/* Testimonial/Quote Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass rounded-3xl p-10 md:p-16 relative">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <GooseLogo className="w-12 h-12" />
              </div>
              <blockquote className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-8">
                "Marketing should happen contextually, within the community. It's far more convincing when you're part of the conversation, not shouting from the outside."
              </blockquote>
              <div className="text-orange-400 font-semibold">The Egg&Geese Philosophy</div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to put your marketing on autopilot?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Join the waitlist and be first to know when Egg&Geese hatches.
            </p>
            <WaitlistForm variant="hero" />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <GooseLogo className="w-8 h-8" />
                <span className="text-white font-semibold">Egg&Geese</span>
              </div>
              <div className="text-gray-500 text-sm">
                2024 Egg&Geese. Making marketing human again.
              </div>
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Discord</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

function StatCard({ number, label }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{number}</div>
      <div className="text-gray-500 text-sm">{label}</div>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group">
      <div className="mb-4 p-3 bg-orange-500/10 rounded-xl inline-block group-hover:bg-orange-500/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}

function StepCard({ number, title, description, detail }) {
  return (
    <div className="glass rounded-2xl p-8 relative overflow-hidden group hover:bg-white/5 transition-all">
      <div className="flex gap-6">
        <div className="flex-shrink-0">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-orange-500/25">
            {number}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
          <p className="text-gray-400 mb-4 leading-relaxed">{description}</p>
          <div className="text-sm text-orange-400/80 italic bg-orange-500/10 rounded-lg p-3">
            {detail}
          </div>
        </div>
      </div>
    </div>
  )
}

function RoadmapCard({ icon, title, description }) {
  return (
    <div className="glass rounded-xl p-6 flex gap-4 items-start hover:bg-white/5 transition-all">
      <div className="flex-shrink-0 w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </div>
  )
}
