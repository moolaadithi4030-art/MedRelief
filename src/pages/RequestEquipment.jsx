
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Send,
  BrainCircuit,
  Loader2,
  ImageOff
} from 'lucide-react'

const ML_API_URL = 'https://medrelief-ml-api.onrender.com'

export default function RequestEquipment() {
  const location = useLocation()
  const navigate = useNavigate()
  const selected = location.state?.equipment

  const [imageUrl, setImageUrl] = useState(
    selected?.image_url || null
  )
  const [imageLoading, setImageLoading] = useState(false)

  const [form, setForm] = useState({
    equipment_name: selected?.equipment_name || '',
    equipment_category: selected?.category || '',
    description: '',
    quantity: 1,
    urgency: 'medium',
    city: '',
    state: '',
    country: 'India'
  })

  const [loading, setLoading] = useState(false)
  const [predicting, setPredicting] = useState(false)
  const [prediction, setPrediction] = useState(null)
  const [message, setMessage] = useState('')

  async function loadEquipmentImage(name) {
    if (!name) {
      setImageUrl(null)
      return
    }

    setImageLoading(true)

    const { data, error } = await supabase
      .from('equipment')
      .select('image_url')
      .ilike('equipment_name', name)
      .eq('status', 'available')
      .limit(1)
      .maybeSingle()

    if (!error && data?.image_url) {
      setImageUrl(data.image_url)
    } else {
      setImageUrl(null)
    }

    setImageLoading(false)
  }

  function handleChange(e) {
    const { name, value } = e.target

    setForm(prev => ({ ...prev, [name]: value }))
    setPrediction(null)

    if (name === 'equipment_name') {
      loadEquipmentImage(value)
    }
  }

  // Get ML prediction from deployed FastAPI backend
  async function predictFulfillment() {
    setPredicting(true)
    setPrediction(null)
    setMessage('')

    try {
      const { count: inventoryCount, error: inventoryError } =
        await supabase
          .from('equipment')
          .select('id', { count: 'exact', head: true })
          .eq('category', form.equipment_category)
          .eq('status', 'available')

      if (inventoryError) throw inventoryError

      const { count: competingCount, error: competingError } =
        await supabase
          .from('requests')
          .select('id', { count: 'exact', head: true })
          .eq('equipment_category', form.equipment_category)
          .eq('status', 'submitted')

      if (competingError) throw competingError

      const { count: totalRequests, error: totalError } =
        await supabase
          .from('requests')
          .select('id', { count: 'exact', head: true })
          .eq('equipment_category', form.equipment_category)

      if (totalError) throw totalError

      const { count: fulfilledRequests, error: fulfilledError } =
        await supabase
          .from('requests')
          .select('id', { count: 'exact', head: true })
          .eq('equipment_category', form.equipment_category)
          .eq('status', 'delivered')

      if (fulfilledError) throw fulfilledError

      const historicalRate = totalRequests > 0
        ? fulfilledRequests / totalRequests
        : 0.5

      const response = await fetch(
        `${ML_API_URL}/predict`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            available_inventory: inventoryCount || 0,
            competing_requests: competingCount || 0,
            distance_km: 0,
            historical_fulfillment_rate: historicalRate,
            category: form.equipment_category,
            urgency: form.urgency
              .charAt(0).toUpperCase() + form.urgency.slice(1)
          })
        }
      )

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(
          errorData?.detail || 'ML prediction service failed.'
        )
      }

      const result = await response.json()
      setPrediction(result)

    } catch (error) {
      setMessage('Prediction error: ' + error.message)
    } finally {
      setPredicting(false)
    }
  }

  // Submit actual equipment request
  async function submitRequest(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser()

      if (authError || !user) {
        throw new Error('Please log in again.')
      }

      const { error } = await supabase
        .from('requests')
        .insert({
          requester_id: user.id,
          equipment_name: form.equipment_name,
          equipment_category: form.equipment_category,
          description: form.description,
          quantity: Number(form.quantity),
          urgency: form.urgency,
          city: form.city,
          state: form.state,
          country: form.country,
          status: 'submitted'
        })

      if (error) throw error

      setMessage('Request submitted successfully!')

      setTimeout(() => navigate('/my-requests'), 1200)

    } catch (error) {
      setMessage(error.message)
    }

    setLoading(false)
  }

  const inputClass =
    'w-full bg-[#090D18] border border-[#26364B] rounded-xl p-3 text-white outline-none focus:border-[#16D6C2]'

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">

      <button
        onClick={() => navigate('/equipment')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Marketplace
      </button>

      <div className="max-w-2xl mx-auto bg-[#121B2B] border border-[#26364B] rounded-2xl overflow-hidden">

        {imageLoading ? (
          <div className="aspect-[4/3] bg-[#0D1523] flex items-center justify-center">
            <Loader2 size={30} className="animate-spin text-[#16D6C2]" />
          </div>
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={form.equipment_name}
            className="w-full aspect-[4/3] object-contain bg-[#0D1523]"
            onError={() => setImageUrl(null)}
          />
        ) : (
          <div className="aspect-[4/3] bg-[#0D1523] flex flex-col items-center justify-center gap-2 text-slate-500">
            <ImageOff size={32} />
            <span className="text-sm">
              Equipment image unavailable
            </span>
          </div>
        )}

        <div className="p-7">

          <h1 className="text-3xl font-bold mb-2">
            Request Equipment
          </h1>

          <p className="text-slate-400 mb-8">
            Tell us what medical equipment you need.
          </p>

          <form onSubmit={submitRequest} className="space-y-5">

            <div>
              <label className="block mb-2">Equipment Name</label>
              <input
                required
                name="equipment_name"
                value={form.equipment_name}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. Wheelchair"
              />
            </div>

            <div>
              <label className="block mb-2">Category</label>
              <input
                required
                name="equipment_category"
                value={form.equipment_category}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. Mobility"
              />
            </div>

            <div>
              <label className="block mb-2">
                Description / Requirements
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className={inputClass}
                rows="3"
                placeholder="Describe your requirements..."
              />
            </div>

            <div>
              <label className="block mb-2">Quantity</label>
              <input
                required
                type="number"
                min="1"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block mb-2">Urgency</label>
              <select
                name="urgency"
                value={form.urgency}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">City</label>
              <input
                required
                name="city"
                value={form.city}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block mb-2">State</label>
              <input
                required
                name="state"
                value={form.state}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block mb-2">Country</label>
              <input
                required
                name="country"
                value={form.country}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="border border-[#26364B] rounded-xl p-5 space-y-4">

              <div className="flex items-center gap-3">
                <BrainCircuit
                  size={27}
                  className="text-[#16D6C2]"
                />
                <div>
                  <h2 className="font-bold">
                    AI Fulfilment Prediction
                  </h2>
                  <p className="text-xs text-slate-400">
                    Powered by Logistic Regression
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={predictFulfillment}
                disabled={predicting || !form.equipment_category}
                className="w-full border border-[#16D6C2] text-[#16D6C2] rounded-xl py-3 font-semibold flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {predicting
                  ? <Loader2 className="animate-spin" size={18} />
                  : <BrainCircuit size={18} />
                }

                {predicting
                  ? 'Analysing request...'
                  : 'Predict Fulfilment Likelihood'
                }
              </button>

              {prediction && (
                <div className="bg-[#090D18] rounded-xl p-4 space-y-2">
                  <p className="text-sm text-slate-400">
                    Estimated fulfilment likelihood
                  </p>

                  <p className="text-3xl font-bold text-[#16D6C2]">
                    {prediction.fulfillment_probability}%
                  </p>

                  <p className="font-semibold">
                    Prediction level: {prediction.prediction_level}
                  </p>

                  <p className="text-xs text-slate-400">
                    {prediction.message}
                  </p>
                </div>
              )}

              <p className="text-xs text-slate-500">
                Prototype estimate based on synthetic training data.
                Distance currently uses a temporary zero-value input.
                This prediction does not guarantee fulfilment or affect
                request approval.
              </p>

            </div>

            {message && (
              <p className="text-[#16D6C2]">{message}</p>
            )}

            <button
              disabled={loading}
              className="w-full bg-[#16D6C2] text-[#090D18] font-bold rounded-xl py-4 flex justify-center items-center gap-2 disabled:opacity-50"
            >
              <Send size={18} />
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}
