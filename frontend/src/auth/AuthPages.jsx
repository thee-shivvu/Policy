import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react'; // Optional: for password visibility toggle
import { loginAgent } from '../api/authApi';
import { toast } from 'react-toastify';

export default function AuthPages() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handleLogin = async (e) => {
    e.preventDefault();

    const payload = {
      email,
      password
    }

    if (!payload.email || !payload.password) {
      toast.warn("Please fill all the fields");
      return;
    }
    try {
      const res = await loginAgent(payload);
      console.log(res)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-xl border border-gray-100 p-8 shadow-sm transition-all duration-300">

        {/* 1. STITCH LOGO */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#1A1A1A] rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <span className="text-xl font-bold tracking-wider text-[#1A1A1A]">POLICY</span>
          </div>
        </div>

        {/* 2. LOG IN FORM */}
        <form className="space-y-4" onSubmit={(e) => handleLogin(e)}>
          <div>
            <label className="block text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-[#1A1A1A] focus:outline-none focus:border-teal-600 transition-colors"
              required
            />
          </div>

          <div className="relative">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider">
                Password
              </label>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-[#1A1A1A] focus:outline-none focus:border-teal-600 transition-colors pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-[#1A1A1A] hover:bg-black text-white font-medium py-3 px-4 rounded-lg text-sm tracking-wide transition-colors uppercase"
          >
            Log In
          </button>
        </form>

      </div>
    </div>
  );
}