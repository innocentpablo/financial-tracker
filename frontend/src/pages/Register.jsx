import { useState } from 'react'
import { register } from '../api/auth'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { UserPlus, User, Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react'

export default function Register() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const { data } = await register({ fullName, email, password })
      localStorage.setItem('token', data.token)
      toast.success('Registration successful! Welcome aboard 🎉')
      navigate('/')
      window.location.reload()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen w-full flex items-center justify-center relative overflow-hidden py-4">
      {/* Background Image with Blue-Brown Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1911&auto=format")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-amber-800/60 backdrop-blur-sm"></div>
      </div>

      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating sparkles */}
      <div className="absolute top-6 left-6 text-white/20 animate-float">
        <Sparkles size={32} />
      </div>
      <div className="absolute bottom-6 right-6 text-white/20 animate-float-delayed">
        <Sparkles size={24} />
      </div>

      {/* Register Card - with margin to avoid touching top/bottom */}
      <div className="relative w-[90%] max-w-md animate-fadeIn my-2">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-5 border border-white/20">
          <div className="text-center mb-3">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-amber-500 rounded-xl mb-2 shadow-lg">
              <UserPlus size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-0.5 tracking-tight">Create Account</h1>
            <p className="text-gray-200 text-xs">Start managing your finances today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-[11px] font-semibold text-gray-200 mb-0.5 flex items-center gap-1.5">
                  <User size={11} /> Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-sm"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-[11px] font-semibold text-gray-200 mb-0.5 flex items-center gap-1.5">
                  <Mail size={11} /> Email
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
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-[11px] font-semibold text-gray-200 mb-0.5 flex items-center gap-1.5">
                  <Lock size={11} /> Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-sm pr-7"
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-md group-focus-within:opacity-100"></div>
              <div className="relative bg-white/5 backdrop-blur-sm rounded-lg p-2.5 border border-white/20 group-hover:border-white/30 transition focus-within:border-blue-400">
                <label className="block text-[11px] font-semibold text-gray-200 mb-0.5 flex items-center gap-1.5">
                  <Lock size={11} /> Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-gray-300 outline-none text-sm"
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-amber-500 hover:from-blue-600 hover:to-amber-600 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 transform hover:scale-[1.01] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-lg text-sm"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <UserPlus size={16} /> Sign Up
                </>
              )}
            </button>
          </form>

          <div className="relative my-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-[11px]">
              <span className="px-2 bg-white/10 text-gray-200 rounded-full">Already have an account?</span>
            </div>
          </div>

          <Link
            to="/login"
            className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition border border-white/20 hover:border-white/40 text-sm backdrop-blur-sm"
          >
            Sign In <UserPlus size={15} />
          </Link>

          <div className="mt-3 pt-2 border-t border-white/20 flex justify-around">
            <div className="text-center">
              <div className="text-lg">📊</div>
              <p className="text-[10px] text-gray-200 mt-0.5">Track</p>
            </div>
            <div className="text-center">
              <div className="text-lg">💰</div>
              <p className="text-[10px] text-gray-200 mt-0.5">Budget</p>
            </div>
            <div className="text-center">
              <div className="text-lg">🎯</div>
              <p className="text-[10px] text-gray-200 mt-0.5">Save</p>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-300 text-[10px] mt-3 opacity-80">
          🔒 Secure registration • Start your financial journey
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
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