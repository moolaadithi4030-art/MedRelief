
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {
  ArrowLeft,
  ClipboardList,
  RefreshCw,
  ImageOff
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function MyRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function loadRequests() {
    setLoading(true)
    setMessage('')

    try {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser()

      if (authError || !user) {
        navigate('/login')
        return
      }

      const { data, error } = await supabase
        .from('requests')
        .select('*')
        .eq('requester_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      const equipmentNames = [
        ...new Set(
          (data || [])
            .map(request => request.equipment_name)
            .filter(Boolean)
        )
      ]

      let equipmentData = []

      if (equipmentNames.length > 0) {
        const { data: equipment, error: equipmentError } =
          await supabase
            .from('equipment')
            .select('equipment_name, image_url')
            .in('equipment_name', equipmentNames)

        if (equipmentError) throw equipmentError

        equipmentData = equipment || []
      }

      const requestsWithImages = (data || []).map(request => {
        const matchingEquipment = equipmentData.find(
          item =>
            item.equipment_name?.toLowerCase() ===
            request.equipment_name?.toLowerCase()
        )

        return {
          ...request,
          image_url: matchingEquipment?.image_url || null
        }
      })

      setRequests(requestsWithImages)

    } catch (error) {
      setMessage(error.message)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadRequests()
  }, [])

  const statusColor = {
    submitted: 'text-amber-300',
    approved: 'text-emerald-400',
    rejected: 'text-red-400',
    waitlisted: 'text-violet-300',
    delivered: 'text-[#16D6C2]'
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">

      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-2">My Requests</h1>

      <p className="text-slate-400 mb-8">
        Track the progress of your equipment requests.
      </p>

      {message && (
        <p className="text-red-400 mb-5">{message}</p>
      )}

      {loading ? (
        <p>Loading your requests...</p>
      ) : requests.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-10 text-center">
          <ClipboardList
            size={40}
            className="mx-auto text-[#16D6C2] mb-4"
          />

          <p>No requests submitted yet.</p>

          <button
            onClick={() => navigate('/equipment')}
            className="mt-5 text-[#16D6C2] font-semibold"
          >
            Browse Equipment →
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {requests.map(request => (
            <div
              key={request.id}
              className="bg-[#121B2B] border border-[#26364B] rounded-2xl overflow-hidden"
            >

              {request.image_url ? (
                <img
                  src={request.image_url}
                  alt={request.equipment_name}
                  className="w-full aspect-[4/3] object-contain bg-[#0D1523]"
                  onError={e => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <div className="aspect-[4/3] bg-[#0D1523] flex flex-col items-center justify-center gap-2 text-slate-500">
                  <ImageOff size={30} />
                  <span className="text-sm">
                    Equipment image unavailable
                  </span>
                </div>
              )}

              <div className="p-6">

                <h2 className="text-xl font-bold mb-2">
                  {request.equipment_name}
                </h2>

                <p className="text-[#16D6C2] mb-4">
                  {request.equipment_category}
                </p>

                <div className="text-sm text-slate-300 space-y-2">
                  <p>Quantity: {request.quantity}</p>
                  <p>Urgency: {request.urgency}</p>

                  <p>
                    Location: {[
                      request.city,
                      request.state,
                      request.country
                    ].filter(Boolean).join(', ')}
                  </p>

                  <p>
                    Submitted: {
                      new Date(request.created_at).toLocaleDateString()
                    }
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#26364B]">
                  <span className="text-slate-400 text-sm">
                    Current status
                  </span>

                  <p className={`font-bold mt-1 ${
                    statusColor[request.status] || 'text-slate-300'
                  }`}>
                    {request.status?.replaceAll('_', ' ').toUpperCase()}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      )}

      <button
        onClick={loadRequests}
        className="mt-8 flex items-center gap-2 text-slate-400"
      >
        <RefreshCw size={16} /> Refresh Requests
      </button>

    </div>
  )
}
