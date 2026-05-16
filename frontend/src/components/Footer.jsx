import { Mail, Code, Briefcase, Share2, Heart, MessageCircle } from 'lucide-react'
// Use these if Instagram/Twitter are not available in your version

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  const whatsappNumber = "1234567890"
  const whatsappMessage = "Hello! I need assistance with FinTracker"
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const socialLinks = {
    instagram: "https://instagram.com/yourusername",
    twitter: "https://twitter.com/yourusername",
    email: "mailto:contact@fintracker.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/company/yourcompany"
  }

  return (
    <footer className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 py-3 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-center md:text-left">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">FinTracker</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">Finance management</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Features</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Security</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">About</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Contact</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Privacy</a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Terms</a>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {/* Instagram - using text instead of icon if needed */}
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-pink-600 transition text-xs" title="Instagram">
                📷
              </a>
              {/* Twitter - using text instead of icon if needed */}
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-400 transition text-xs" title="Twitter">
                🐦
              </a>
              <a href={socialLinks.email} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 transition" title="Email">
                <Mail size={14} />
              </a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 transition" title="GitHub">
                <Code size={14} />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-700 transition" title="LinkedIn">
                <Briefcase size={14} />
              </a>
            </div>

            <span className="text-gray-300 dark:text-gray-600">|</span>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full transition text-xs font-medium">
              <MessageCircle size={14} />
              <span>Chat</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-3 pt-2">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
            <p className="flex items-center gap-1">
              Made with <Heart size={10} className="text-red-500" /> by Fin pablo
            </p>
            <p>&copy; {currentYear} FinTracker. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}