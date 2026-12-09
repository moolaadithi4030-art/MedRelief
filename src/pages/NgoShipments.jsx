
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {
  ArrowLeft,
  Truck,
  RefreshCw,
  ImageOff
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function NgoShipments() {
  const [shipments, setShipments] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [ngoId, setNgoId] = useState(null)
  const [busy, setBusy] = useState(null)

  const navigate = useNavigate()

  async function loadShipments() {
    setLoading(true)
    setMessage('')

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

      // Get logged-in NGO
      const { data: ngo, error: ngoError } = await supabase
        .from('ngos')
        .select('id')
        .eq('profile_id', user.id)
        .maybeSingle()

      if (ngoError) {
        throw new Error('NGO lookup failed: ' + ngoError.message)
      }

      if (!ngo) {
        throw new Error(
          `No NGO account found for ${user.email}.`
        )
      }

      setNgoId(ngo.id)

      // Fetch NGO shipments
      const { data, error } = await supabase
        .from('shipments')
        .select('*')
        .eq('assigned_ngo', ngo.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Fetch equipment images
      const equipmentIds = [
        ...new Set(
          (data || [])
            .map(item => item.equipment_id)
            .filter(Boolean)
        )
      ]

      let equipmentData = []

      if (equipmentIds.length > 0) {
        const { data: equipment, error: equipmentError } =
          await supabase
            .from('equipment')
            .select('id, equipment_name, category, image_url')
            .in('id', equipmentIds)

        if (equipmentError) throw equipmentError

        equipmentData = equipment || []
      }

      const shipmentsWithImages = (data || []).map(shipment => {
        const equipment = equipmentData.find(
          item => item.id === shipment.equipment_id
        )

        return {
          ...shipment,
          equipment_name: equipment?.equipment_name || 'Equipment',
          category: equipment?.category || '',
          image_url: equipment?.image_url || null
        }
      })

      setShipments(shipmentsWithImages)

    } catch (error) {
      console.error('Shipment loading error:', error)
      setMessage(error.message || 'Unable to load shipments.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadShipments()
  }, [])

  // Update shipment using secure Supabase RPC
  async function updateShipment(shipment, status) {
    setBusy(shipment.id)
    setMessage('')

    try {
      const { data, error } = await supabase.rpc(
        'update_shipment_delivery',
        {
          p_shipment_id: shipment.id,
          p_status: status
        }
      )

      if (error) throw error

      if (!data?.success) {
        throw new Error('Shipment update was not successful.')
      }

      setMessage(
        status === 'delivered'
          ? 'Equipment successfully delivered and removed from marketplace!'
          : status === 'in_transit'
            ? 'Shipment successfully marked In Transit!'
            : 'Shipment successfully marked Shipped!'
      )

      await loadShipments()

    } catch (error) {
      console.error('Shipment update error:', error)
      setMessage(error.message || 'Unable to update shipment.')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">

      {/* Back button */}
      <button
        onClick={() => navigate('/ngo/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Shipment Management
          </h1>

          <p className="text-slate-400">
            Track and update equipment deliveries.
          </p>
        </div>

        <Truck
          size={36}
          className="text-[#16D6C2]"
        />
      </div>

      {/* Message */}
      {message && (
        <div className="mb-5 rounded-xl border border-[#26364B] bg-[#121B2B] p-4 text-sm text-[#16D6C2] break-words">
          {message}
        </div>
      )}

      {/* Shipment list */}
      {loading ? (
        <p>Loading shipments...</p>
      ) : shipments.length === 0 ? (

        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-8 text-center">
          No shipments assigned to your NGO yet.
        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-6">

          {shipments.map(shipment => (

            <div
              key={shipment.id}
              className="bg-[#121B2B] border border-[#26364B] rounded-2xl overflow-hidden"
            >

              {/* Equipment image */}
              {shipment.image_url ? (

                <img
                  src={shipment.image_url}
                  alt={shipment.equipment_name}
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
                  {shipment.equipment_name}
                </h2>

                {shipment.category && (
                  <p className="text-[#16D6C2] mb-5">
                    {shipment.category}
                  </p>
                )}

                <h3 className="text-lg font-semibold mb-4">
                  Shipment Details
                </h3>

                <div className="text-sm text-slate-300 space-y-3 mb-6">

                  <p>
                    Tracking number: {shipment.tracking_number || 'Not assigned'}
                  </p>

                  <p>
                    Equipment ID: {shipment.equipment_id}
                  </p>

                  <p>
                    Request ID: {shipment.request_id}
                  </p>

                  <p>
                    Status:{' '}
                    <span className="text-[#16D6C2]">
                      {shipment.shipping_status || 'Pending'}
                    </span>
                  </p>

                </div>

                {/* Shipment actions */}
                <div className="flex flex-wrap gap-3">

                  {!['shipped', 'in_transit', 'delivered'].includes(
                    shipment.shipping_status
                  ) && (

                    <button
                      disabled={busy === shipment.id}
                      onClick={() =>
                        updateShipment(shipment, 'shipped')
                      }
                      className="bg-[#16D6C2] text-[#090D18] font-bold rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      {busy === shipment.id
                        ? 'Updating...'
                        : 'Mark Shipped'}
                    </button>

                  )}

                  {shipment.shipping_status === 'shipped' && (

                    <button
                      disabled={busy === shipment.id}
                      onClick={() =>
                        updateShipment(shipment, 'in_transit')
                      }
                      className="bg-violet-500/10 text-violet-300 border border-violet-500/30 rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      {busy === shipment.id
                        ? 'Updating...'
                        : 'Mark In Transit'}
                    </button>

                  )}

                  {shipment.shipping_status === 'in_transit' && (

                    <button
                      disabled={busy === shipment.id}
                      onClick={() =>
                        updateShipment(shipment, 'delivered')
                      }
                      className="bg-[#16D6C2] text-[#090D18] font-bold rounded-xl px-4 py-3 disabled:opacity-50"
                    >
                      {busy === shipment.id
                        ? 'Updating...'
                        : 'Mark Delivered'}
                    </button>

                  )}

                  {shipment.shipping_status === 'delivered' && (

                    <p className="text-[#16D6C2] font-semibold">
                      <Truck
                        className="inline mr-2"
                        size={18}
                      />
                      Successfully Delivered
                    </p>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* Refresh */}
      <button
        onClick={loadShipments}
        disabled={loading}
        className="mt-8 flex items-center gap-2 text-slate-400 disabled:opacity-50"
      >
        <RefreshCw size={16} />
        Refresh Shipments
      </button>

    </div>
  )
}
