
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {
  ArrowLeft,
  ClipboardList,
  RefreshCw,
  Truck,
  ImageOff
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function NgoRequests() {
  const [requests, setRequests] = useState([])
  const [shipmentRequestIds, setShipmentRequestIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(null)

  const navigate = useNavigate()

  async function getNgoId() {
    const {
      data: { user },
      error
    } = await supabase.auth.getUser()

    if (error || !user) {
      throw new Error('Please log in again.')
    }

    const { data: ngo, error: ngoError } = await supabase
      .from('ngos')
      .select('id')
      .eq('profile_id', user.id)
      .limit(1)
      .maybeSingle()

    if (ngoError || !ngo) {
      throw new Error('NGO account not found.')
    }

    return ngo.id
  }

  async function getAllShipmentRequestIds() {
    const { data, error } = await supabase.rpc(
      'get_existing_shipment_request_ids'
    )

    if (error) throw error

    return (data || []).map(item => item.request_id)
  }

  async function loadRequests() {
    setLoading(true)
    setMessage('')

    try {
      const { data, error } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      const equipmentNames = [
        ...new Set(
          (data || [])
            .map(r => r.equipment_name)
            .filter(Boolean)
        )
      ]

      let equipmentImages = []

      if (equipmentNames.length > 0) {
        const { data: equipmentData, error: imageError } =
          await supabase
            .from('equipment')
            .select('equipment_name, image_url')
            .in('equipment_name', equipmentNames)

        if (imageError) throw imageError

        equipmentImages = equipmentData || []
      }

      const requestsWithImages = (data || []).map(request => {
        const matchingEquipment = equipmentImages.find(
          item =>
            item.equipment_name?.toLowerCase() ===
            request.equipment_name?.toLowerCase()
        )

        return {
          ...request,
          image_url: matchingEquipment?.image_url || null
        }
      })

      const existingShipmentIds =
        await getAllShipmentRequestIds()

      setRequests(requestsWithImages)
      setShipmentRequestIds(existingShipmentIds)
    } catch (error) {
      setMessage(error.message)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadRequests()
  }, [])

  async function createShipment(request) {
    const ngoId = await getNgoId()

    // Check all existing shipments, including those assigned
    // to another NGO.
    const existingIds = await getAllShipmentRequestIds()

    if (existingIds.includes(request.id)) {
      setShipmentRequestIds(existingIds)
      setMessage('A shipment already exists for this request.')
      return
    }

    const { data: equipment, error: equipmentError } =
      await supabase
        .from('equipment')
        .select('id')
        .eq('status', 'available')
        .ilike('equipment_name', request.equipment_name)
        .limit(1)
        .maybeSingle()

    if (equipmentError) throw equipmentError

    if (!equipment) {
      throw new Error(
        'No matching available equipment found. The request is approved, but a shipment cannot be created yet.'
      )
    }

    const { error: insertError } = await supabase
      .from('shipments')
      .insert({
        equipment_id: equipment.id,
        request_id: request.id,
        assigned_ngo: ngoId,
        tracking_number: `MR-${Date.now()}`,
        shipping_status: 'pending'
      })

    if (insertError) {
      if (insertError.code === '23505') {
        await loadRequests()
        throw new Error(
          'A shipment has already been created for this equipment.'
        )
      }

      throw insertError
    }

    setMessage('Shipment created successfully.')
    await loadRequests()
  }

  async function updateStatus(request, status) {
    setBusy(request.id)
    setMessage('')

    try {
      if (status === 'approved') {
        const { data: equipment, error: equipmentError } =
          await supabase
            .from('equipment')
            .select('id')
            .eq('status', 'available')
            .ilike('equipment_name', request.equipment_name)
            .limit(1)
            .maybeSingle()

        if (equipmentError) throw equipmentError

        if (!equipment) {
          throw new Error(
            'No matching available equipment found. Please check the inventory first.'
          )
        }
      }

      const { data: updated, error } = await supabase
        .from('requests')
        .update({ status })
        .eq('id', request.id)
        .eq('status', 'submitted')
        .select('id')
        .maybeSingle()

      if (error) throw error

      if (!updated) {
        throw new Error(
          'This request has already been handled by another NGO.'
        )
      }

      if (status === 'approved') {
        await createShipment(request)
      } else {
        setMessage(`Request ${status} successfully.`)
        await loadRequests()
      }
    } catch (error) {
      setMessage(error.message)
      await loadRequests()
    }

    setBusy(null)
  }

  async function handleCreateShipment(request) {
    setBusy(request.id)
    setMessage('')

    try {
      await createShipment(request)
    } catch (error) {
      setMessage(error.message)
    }

    setBusy(null)
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">
      <button
        onClick={() => navigate('/ngo/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-2">
        Incoming Requests
      </h1>

      <p className="text-slate-400 mb-8">
        Review and manage equipment requests.
      </p>

      {message && (
        <p className="text-[#16D6C2] mb-5">
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading requests...</p>
      ) : requests.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-8 text-center">
          No equipment requests yet.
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
                <div className="flex justify-between mb-4">
                  <h2 className="text-xl font-bold">
                    {request.equipment_name}
                  </h2>
                  <ClipboardList className="text-[#16D6C2]" />
                </div>

                <p className="text-[#16D6C2] mb-3">
                  {request.equipment_category}
                </p>

                <p className="text-slate-400 mb-4">
                  {request.description || 'No description provided.'}
                </p>

                <div className="text-sm text-slate-300 space-y-2 mb-5">
                  <p>Quantity: {request.quantity}</p>
                  <p>Urgency: {request.urgency}</p>
                  <p>
                    Location:{' '}
                    {[request.city, request.state, request.country]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  <p>Status: {request.status}</p>
                </div>

                {request.status === 'submitted' && (
                  <div className="flex flex-wrap gap-3">
                    <button
                      disabled={busy === request.id}
                      onClick={() =>
                        updateStatus(request, 'approved')
                      }
                      className="bg-[#16D6C2] text-[#090D18] font-bold rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      Approve & Create Shipment
                    </button>

                    <button
                      disabled={busy === request.id}
                      onClick={() =>
                        updateStatus(request, 'waitlisted')
                      }
                      className="bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      Waitlist
                    </button>

                    <button
                      disabled={busy === request.id}
                      onClick={() =>
                        updateStatus(request, 'rejected')
                      }
                      className="bg-red-500/10 text-red-400 border border-red-500/30 rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                )}

                {request.status === 'approved' &&
                  !shipmentRequestIds.includes(request.id) && (
                    <button
                      disabled={busy === request.id}
                      onClick={() =>
                        handleCreateShipment(request)
                      }
                      className="flex items-center gap-2 bg-[#16D6C2] text-[#090D18] font-bold rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      <Truck size={18} />
                      Create Shipment
                    </button>
                  )}

                {shipmentRequestIds.includes(request.id) && (
                  <p className="text-[#16D6C2] font-medium">
                    <Truck className="inline mr-2" size={18} />
                    Shipment already created
                  </p>
                )}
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
