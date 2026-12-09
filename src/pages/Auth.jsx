
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import {
  HeartHandshake,
  Building2,
  UserRound,
  ArrowRight,
  ArrowLeft
} from 'lucide-react'

export default function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const isNgo = location.pathname.startsWith('/ngo')

  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    organization: '',
    registration: ''
  })

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      if (mode === 'signup') {
        const metadata = {
          full_name: form.name,
          role: isNgo ? 'ngo' : 'user'
        }

        if (isNgo) {
          metadata.organization_name = form.organization
          metadata.registration_number = form.registration
        }

        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { data: metadata }
        })

        if (error) throw error

        if (!data.session) {
          setSuccess('Account created! Please log in.')
          setMode('login')
          return
        }

        navigate(isNgo ? '/ngo/dashboard' : '/dashboard')
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password
        })

        if (error) throw error

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single()

        if (profileError) throw profileError

        if (isNgo && profile.role !== 'ngo') {
          await supabase.auth.signOut()
          throw new Error('Please use an NGO account.')
        }

        if (!isNgo && profile.role === 'ngo') {
          await supabase.auth.signOut()
          throw new Error('Please use the NGO portal.')
        }

        navigate(isNgo ? '/ngo/dashboard' : '/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] flex items-center justify-center p-5">
      <div className="w-full max-w-md">

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-5 text-sm text-slate-400 hover:text-[#16D6C2] transition"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-8 text-xl font-bold"
        >
          <HeartHandshake className="text-[#16D6C2]" />
          MedRelief
        </button>

        <div className="rounded-3xl border border-[#26364B] bg-[#121B2B] p-7 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            {isNgo
              ? <Building2 size={30} className="text-[#A99AFF]" />
              : <UserRound size={30} className="text-[#16D6C2]" />}
            <div>
              <h1 className="text-2xl font-bold">
                {isNgo ? 'NGO Portal' : 'User Portal'}
              </h1>
              <p className="text-sm text-slate-400">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 bg-[#090D18] rounded-xl p-1 mb-6">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 rounded-lg ${mode === 'login' ? 'bg-[#26364B]' : ''}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 rounded-lg ${mode === 'signup' ? 'bg-[#26364B]' : ''}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <input
                  required
                  name="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={update}
                  className="w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 outline-none"
                />

                {isNgo && <>
                  <input
                    required
                    name="organization"
                    placeholder="Organization name"
                    value={form.organization}
                    onChange={update}
                    className="w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 outline-none"
                  />
                  <input
                    required
                    name="registration"
                    placeholder="NGO registration number"
                    value={form.registration}
                    onChange={update}
                    className="w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 outline-none"
                  />
                </>}
              </>
            )}

            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={update}
              className="w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 outline-none"
            />

            <input
              required
              type="password"
              name="password"
              minLength={6}
              placeholder="Password"
              value={form.password}
              onChange={update}
              className="w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 outline-none"
            />

            {error && <p className="text-red-400 text-sm">{error}</p>}
            {success && <p className="text-[#16D6C2] text-sm">{success}</p>}

            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#16D6C2] text-[#090D18] font-bold p-3 disabled:opacity-50"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <button
          onClick={() => navigate(isNgo ? '/login' : '/ngo/login')}
          className="w-full mt-5 text-sm text-slate-400 hover:text-[#16D6C2]"
        >
          {isNgo ? 'Are you a regular user? Login here' : 'Represent an NGO? Access NGO Portal'}
        </button>
      </div>
    </div>
  )
}
