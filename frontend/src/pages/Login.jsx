import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const success = await login(email, password)
    setLoading(false)
    if (success) navigate('/')
  }

  return (
    <div className="h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Background Image with Blue-Brown Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1911&auto=format")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-amber-800/60 backdrop-blur-sm"></div>
      </div>

      {/* Animated background orbs (optional) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating icons decoration */}
      <div className="absolute top-6 left-6 text-white/20 animate-float">
        <Sparkles size={36} />
      </div>
      <div className="absolute bottom-6 right-6 text-white/20 animate-float-delayed">
        <Sparkles size={28} />
      </div>

      {/* Login Card */}
      <div className="relative w-[90%] max-w-md animate-fadeIn">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20">
          {/* Header */}
          <div className="text-center mb-5">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-amber-500 rounded-2xl mb-3 shadow-lg">
              <LogIn size={28} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">Welcome Back</h1>
            <p className="text-gray-200 text-sm">Sign in to your financial dashboard</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-xs font-semibold text-gray-200 mb-1 flex items-center gap-2">
                  <Mail size={12} /> Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-sm"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-xs font-semibold text-gray-200 mb-1 flex items-center gap-2">
                  <Lock size={12} /> Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-sm"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-amber-500 hover:from-blue-600 hover:to-amber-600 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <LogIn size={18} /> Sign In
                </>
              )}
            </button>
          </form>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white/10 text-gray-200 rounded-full">New here?</span>
            </div>
          </div>

          <Link
            to="/register"
            className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition border border-white/20 hover:border-white/40 text-sm backdrop-blur-sm"
          >
            Create Account <ArrowRight size={16} />
          </Link>

          <div className="mt-5 pt-3 border-t border-white/20 flex justify-around">
            <div className="text-center">
              <div className="text-xl">📊</div>
              <p className="text-xs text-gray-200 mt-1">Track</p>
            </div>
            <div className="text-center">
              <div className="text-xl">💰</div>
              <p className="text-xs text-gray-200 mt-1">Budget</p>
            </div>
            <div className="text-center">
              <div className="text-xl">🎯</div>
              <p className="text-xs text-gray-200 mt-1">Save</p>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-300 text-xs mt-4 opacity-80">
          🔒 Secure & encrypted • Your data is safe
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: floatDelayed 8s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  )
}