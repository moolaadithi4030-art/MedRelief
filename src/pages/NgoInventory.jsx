import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { ArrowLeft, Package, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function NgoInventory() {
  const [equipment, setEquipment] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function loadInventory() {
    setLoading(true)

    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setMessage(error.message)
    else setEquipment(data || [])

    setLoading(false)
  }

  useEffect(() => {
    loadInventory()
  }, [])

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">
      <button
        onClick={() => navigate('/ngo/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Equipment Inventory</h1>
          <p className="text-slate-400">
            View verified equipment available on MedRelief.
          </p>
        </div>
        <Package size={35} className="text-[#16D6C2]" />
      </div>

      {message && <p className="text-red-400 mb-5">{message}</p>}

      {loading ? (
        <p>Loading inventory...</p>
      ) : equipment.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-8 text-center">
          No equipment in inventory yet.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipment.map(item => (
            <div
              key={item.id}
              className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold mb-2">
                {item.equipment_name}
              </h2>

              <p className="text-[#16D6C2] mb-4">{item.category}</p>

              <p className="text-slate-400 text-sm mb-4">
                {item.description || 'No description provided.'}
              </p>

              <div className="text-sm text-slate-300 space-y-2">
                <p>Condition: {item.condition}</p>
                <p>
                  Location: {[item.city, item.state, item.country]
                    .filter(Boolean).join(', ')}
                </p>
                <p>Status: {item.status}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={loadInventory}
        className="mt-8 flex items-center gap-2 text-slate-400"
      >
        <RefreshCw size={16} /> Refresh Inventory
      </button>
    </div>
  )
}