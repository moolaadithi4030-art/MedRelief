
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowLeft
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function NgoVerification() {
  const [donations, setDonations] = useState([])
  const [ngoId, setNgoId] = useState(null)
  const [comments, setComments] = useState({})
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(null)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')

  const navigate = useNavigate()

  async function loadDonations() {
    setLoading(true)

    try {
      const {
        data: { user },
        error: authError
      } = await supabase.auth.getUser()

      if (authError) throw authError

      if (!user) {
        navigate('/ngo/login')
        return
      }

      const { data: ngo, error: ngoError } = await supabase
        .from('ngos')
        .select('id')
        .eq('profile_id', user.id)
        .single()

      if (ngoError) throw ngoError

      setNgoId(ngo.id)

      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .eq('status', 'submitted')
        .order('submitted_at', { ascending: false })

      if (error) throw error

      setDonations(data || [])
    } catch (error) {
      setMessage(error.message || 'Unable to load donations.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDonations()
  }, [])

  async function reviewDonation(donation, decision) {
    if (!ngoId || busy) return

    setBusy(donation.id)
    setMessage('')

    const reviewComments = comments[donation.id] || ''
    const now = new Date().toISOString()

    try {
      // Step 1: Add equipment to marketplace if approved
      if (decision === 'approved') {
        const equipmentData = {
          donation_id: donation.id,
          equipment_name: donation.equipment_name,
          category: donation.category,
          description: donation.description,
          condition: donation.condition,
          city: donation.city,
          state: donation.state,
          country: donation.country,
          image_url: donation.photo_urls?.[0] || null,
          status: 'available',
          verified_by_ngo: ngoId,
          verified_at: now
        }

        // Check whether equipment was already inserted
        const { data: existingEquipment, error: checkError } =
          await supabase
            .from('equipment')
            .select('id')
            .eq('donation_id', donation.id)
            .maybeSingle()

        if (checkError) throw checkError

        if (existingEquipment) {
          const { error: equipmentError } = await supabase
            .from('equipment')
            .update(equipmentData)
            .eq('id', existingEquipment.id)

          if (equipmentError) throw equipmentError
        } else {
          const { error: equipmentError } = await supabase
            .from('equipment')
            .insert(equipmentData)

          if (equipmentError) throw equipmentError
        }
      }

      // Step 2: Review donation through secure database function
      const { error: reviewError } = await supabase.rpc(
        'review_donation',
        {
          p_donation_id: donation.id,
          p_decision: decision,
          p_comments: reviewComments
        }
      )

      if (reviewError) throw reviewError

      // Step 3: Show success and refresh pending donations
      setMessage(
        decision === 'approved'
          ? 'Donation approved successfully! Equipment is now available.'
          : 'Donation rejected successfully.'
      )

      setMessageType('success')

      await loadDonations()

    } catch (error) {
      setMessage(error.message || 'Something went wrong.')
      setMessageType('error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">

      <button
        onClick={() => navigate('/ngo/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-2">
        Donation Verification
      </h1>

      <p className="text-slate-400 mb-8">
        Review donated equipment before it becomes available.
      </p>

      {message && (
        <div
          className={`mb-5 p-4 rounded-xl border ${
            messageType === 'error'
              ? 'text-red-400 bg-red-500/10 border-red-500/30'
              : 'text-[#16D6C2] bg-[#16D6C2]/10 border-[#16D6C2]/30'
          }`}
        >
          {message}
        </div>
      )}

      {loading ? (
        <p className="text-slate-400">Loading donations...</p>
      ) : donations.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-8 text-center">
          <CheckCircle
            size={40}
            className="mx-auto mb-3 text-[#16D6C2]"
          />

          <p className="text-slate-300">
            No pending donations right now.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {donations.map(donation => {
            const photos = Array.isArray(donation.photo_urls)
              ? donation.photo_urls
              : []

            return (
              <div
                key={donation.id}
                className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-6"
              >

                <div className="flex justify-between gap-3 mb-4">
                  <h2 className="text-xl font-bold">
                    {donation.equipment_name}
                  </h2>

                  <span className="text-xs text-amber-300">
                    Pending review
                  </span>
                </div>

                {photos.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {photos.map((url, index) => (
                      <img
                        key={index}
                        src={url}
                        alt={`${donation.equipment_name} ${index + 1}`}
                        className="w-full h-44 object-cover rounded-xl border border-[#26364B]"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-[#090D18] rounded-xl p-8 text-center text-slate-500 mb-5">
                    No equipment photo uploaded.
                  </div>
                )}

                <p className="text-[#16D6C2] mb-3">
                  {donation.category}
                </p>

                <p className="text-slate-400 mb-4">
                  {donation.description}
                </p>

                <div className="text-sm text-slate-300 space-y-2 mb-5">
                  <p>
                    Condition: {donation.condition}
                  </p>

                  <p>
                    Brand: {donation.brand || 'Not specified'}
                  </p>

                  <p>
                    Model: {donation.model || 'Not specified'}
                  </p>

                  <p>
                    Age: {donation.age_years ?? 'Not specified'} years
                  </p>

                  <p>
                    Location: {
                      [
                        donation.city,
                        donation.state,
                        donation.country
                      ].filter(Boolean).join(', ')
                    }
                  </p>
                </div>

                <textarea
                  value={comments[donation.id] || ''}
                  onChange={e =>
                    setComments(prev => ({
                      ...prev,
                      [donation.id]: e.target.value
                    }))
                  }
                  placeholder="Add inspection comments..."
                  className="w-full bg-[#090D18] border border-[#26364B] rounded-xl p-3 text-white mb-4 outline-none focus:border-[#16D6C2]"
                  rows="3"
                />

                <div className="flex gap-3">

                  <button
                    disabled={busy !== null}
                    onClick={() =>
                      reviewDonation(donation, 'approved')
                    }
                    className="flex-1 bg-[#16D6C2] text-[#090D18] font-bold rounded-xl py-3 flex justify-center items-center gap-2 disabled:opacity-50"
                  >
                    <CheckCircle size={18} />
                    {busy === donation.id
                      ? 'Processing...'
                      : 'Approve'}
                  </button>

                  <button
                    disabled={busy !== null}
                    onClick={() =>
                      reviewDonation(donation, 'rejected')
                    }
                    className="flex-1 bg-red-500/10 text-red-400 border border-red-500/30 font-bold rounded-xl py-3 flex justify-center items-center gap-2 disabled:opacity-50"
                  >
                    <XCircle size={18} />
                    {busy === donation.id
                      ? 'Processing...'
                      : 'Reject'}
                  </button>

                </div>
              </div>
            )
          })}

        </div>
      )}

      <button
        onClick={loadDonations}
        disabled={loading}
        className="mt-8 flex items-center gap-2 text-slate-400 disabled:opacity-50"
      >
        <RefreshCw size={16} />
        Refresh
      </button>

    </div>
  )
}
