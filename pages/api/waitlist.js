import fs from 'fs'
import path from 'path'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email } = req.body

  // Validate email
  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'Please provide a valid email address' })
  }

  // Email regex for better validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please provide a valid email address' })
  }

  try {
    // Store emails in a JSON file
    const dataDir = path.join(process.cwd(), 'data')
    const filePath = path.join(dataDir, 'waitlist.json')

    // Create data directory if it doesn't exist
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    // Read existing emails
    let waitlist = []
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf8')
      waitlist = JSON.parse(fileContent)
    }

    // Check if email already exists
    const existingEmail = waitlist.find(entry => entry.email.toLowerCase() === email.toLowerCase())
    if (existingEmail) {
      return res.status(200).json({ message: 'You\'re already on the waitlist!' })
    }

    // Add new email with timestamp
    waitlist.push({
      email: email.toLowerCase(),
      timestamp: new Date().toISOString(),
      source: 'landing-page',
    })

    // Save to file
    fs.writeFileSync(filePath, JSON.stringify(waitlist, null, 2))

    // Log for visibility
    console.log(`New waitlist signup: ${email}`)
    console.log(`Total waitlist count: ${waitlist.length}`)

    return res.status(200).json({
      message: 'Welcome to the flock!',
      position: waitlist.length,
    })
  } catch (error) {
    console.error('Waitlist error:', error)
    return res.status(500).json({ message: 'Something went wrong. Please try again.' })
  }
}
