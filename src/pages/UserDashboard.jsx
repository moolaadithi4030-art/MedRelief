
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'
import { Package, Search, ClipboardList, LogOut, HeartHandshake } from 'lucide-react'

export default function UserDashboard() {
  const navigate = useNavigate()

  async function logout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  const actions = [
    {
      icon: Package,
      title: 'Donate Equipment',
      description: 'Share unused medical equipment.',
      path: '/donate'
    },
    {
      icon: Search,
      title: 'Browse Equipment',
      description: 'Find verified available equipment.',
      path: '/equipment'
    },
    {
      icon: ClipboardList,
      title: 'My Requests',
      description: 'Track your equipment requests.',
      path: '/my-requests'
    }
  ]

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-8">
      <header className="flex justify-between items-center mb-14">
        <h1 className="text-2xl font-bold text-[#16D6C2] flex gap-2">
          <HeartHandshake /> MedRelief
        </h1>
        <button onClick={logout} className="flex gap-2 text-slate-400">
          <LogOut /> Logout
        </button>
      </header>

      <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
      <p className="text-slate-400 mb-10">
        Your contributions can make a difference.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {actions.map(({ icon: Icon, title, description, path }) => (
          <button
            key={title}
            onClick={() => navigate(path)}
            className="text-left bg-[#121B2B] border border-[#26364B] rounded-2xl p-7 hover:border-[#16D6C2] hover:-translate-y-1 transition-all"
          >
            <Icon size={34} className="text-[#16D6C2] mb-5" />
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-slate-400">{description}</p>
            <p className="text-[#16D6C2] mt-5 text-sm font-semibold">
              Open section →
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
