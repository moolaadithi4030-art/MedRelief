import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import {
  ShieldCheck, Package, ClipboardList, Truck,
  LogOut, HeartHandshake
} from 'lucide-react'

export default function NgoDashboard() {
  const navigate = useNavigate()

  async function logout() {
    await supabase.auth.signOut()
    navigate('/ngo/login')
  }

  const actions = [
    {
      icon: ShieldCheck,
      title: 'Donation Verification',
      description: 'Review and approve donated equipment.',
      path: '/ngo/verification'
    },
    {
      icon: Package,
      title: 'Equipment Inventory',
      description: 'Manage verified available equipment.',
      path: '/ngo/inventory'
    },
    {
      icon: ClipboardList,
      title: 'Incoming Requests',
      description: 'Review equipment requests.',
      path: '/ngo/requests'
    },
    {
      icon: Truck,
      title: 'Shipment Management',
      description: 'Track equipment deliveries.',
      path: '/ngo/shipments'
    }
  ]

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-8">
      <header className="flex justify-between items-center mb-14">
        <h1 className="text-2xl font-bold text-[#16D6C2] flex gap-2">
          <HeartHandshake /> MedRelief NGO
        </h1>

        <button onClick={logout} className="flex gap-2 text-slate-400">
          <LogOut /> Logout
        </button>
      </header>

      <h2 className="text-3xl font-bold mb-2">NGO Dashboard</h2>
      <p className="text-slate-400 mb-10">
        Manage donations, equipment requests and deliveries.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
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