
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ArrowLeft, PackageCheck, ImagePlus, X } from 'lucide-react'

export default function DonationForm() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState('')

  const [form, setForm] = useState({
    equipment_name: '',
    category: '',
    description: '',
    brand: '',
    model: '',
    age_years: '',
    condition: '',
    city: '',
    state: '',
    country: 'India'
  })

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function selectPhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image must be smaller than 5 MB.')
      return
    }

    setPhoto(file)
    setPreview(URL.createObjectURL(file))
    setMessage('')
  }

  function removePhoto() {
    if (preview) URL.revokeObjectURL(preview)
    setPhoto(null)
    setPreview('')
  }

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data: { user }, error: authError } =
        await supabase.auth.getUser()

      if (authError || !user) {
        throw new Error('Please log in again.')
      }

      if (!photo) {
        throw new Error('Please upload an equipment photo.')
      }

      const extension = photo.name.split('.').pop().toLowerCase()
      const filePath = `${user.id}/${Date.now()}.${extension}`

      const { error: uploadError } = await supabase.storage
        .from('equipment-photos')
        .upload(filePath, photo, {
          cacheControl: '3600',
          upsert: false
        })

      if (uploadError) throw uploadError

      const { data: publicData } = supabase.storage
        .from('equipment-photos')
        .getPublicUrl(filePath)

      const photoUrl = publicData.publicUrl

      const { error: insertError } = await supabase
        .from('donations')
        .insert({
          ...form,
          age_years: form.age_years ? Number(form.age_years) : null,
          donor_id: user.id,
          status: 'submitted',
          photo_urls: [photoUrl]
        })

      if (insertError) throw insertError

      setMessage('Donation submitted successfully! Your photo is saved and the equipment is awaiting NGO review.')

      setForm({
        equipment_name: '',
        category: '',
        description: '',
        brand: '',
        model: '',
        age_years: '',
        condition: '',
        city: '',
        state: '',
        country: 'India'
      })

      removePhoto()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 text-white outline-none focus:border-[#16D6C2]'

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-slate-400 mb-8"
      >
        <ArrowLeft size={18} /> Back to dashboard
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <PackageCheck size={34} className="text-[#16D6C2]" />
          <div>
            <h1 className="text-3xl font-bold">Donate Equipment</h1>
            <p className="text-slate-400">Give medical equipment a second life.</p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div>
            <label className="block mb-2">Equipment name *</label>
            <input required name="equipment_name" value={form.equipment_name}
              onChange={update} className={inputClass}
              placeholder="e.g. Wheelchair" />
          </div>

          <div>
            <label className="block mb-2">Category *</label>
            <select required name="category" value={form.category}
              onChange={update} className={inputClass}>
              <option value="">Choose what your equipment helps with</option>
<option value="Walking and Moving">Walking and Moving – wheelchairs, walkers</option>
<option value="Breathing Support">Breathing Support – oxygen machines, nebulizers</option>
<option value="Checking Health">Checking Health – BP monitors, thermometers</option>
<option value="Beds and Comfort">Beds and Comfort – hospital beds, mattresses</option>
<option value="Patient Care">Patient Care – patient lifts, commode chairs</option>
<option value="Other / Not Sure">Other / Not Sure</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Brand</label>
              <input name="brand" value={form.brand} onChange={update}
                className={inputClass} placeholder="Brand name" />
            </div>
            <div>
              <label className="block mb-2">Model</label>
              <input name="model" value={form.model} onChange={update}
                className={inputClass} placeholder="Model number" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Age (years)</label>
              <input type="number" min="0" step="0.1" name="age_years"
                value={form.age_years} onChange={update}
                className={inputClass} placeholder="e.g. 2" />
            </div>
            <div>
              <label className="block mb-2">Condition *</label>
              <select required name="condition" value={form.condition}
                onChange={update} className={inputClass}>
                <option value="">Select condition</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-2">Description *</label>
            <textarea required name="description" value={form.description}
              onChange={update} rows="4" className={inputClass}
              placeholder="Describe the equipment, usage and any defects." />
          </div>

          <div>
            <label className="block mb-3">Equipment photo *</label>

            {preview ? (
              <div className="relative max-w-sm">
                <img
                  src={preview}
                  alt="Equipment preview"
                  className="w-full h-56 object-cover rounded-xl border border-[#26364B]"
                />
                <button
                  type="button"
                  onClick={removePhoto}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#26364B] rounded-xl p-8 cursor-pointer hover:border-[#16D6C2]">
                <ImagePlus size={36} className="text-[#16D6C2]" />
                <span className="text-slate-300">Click to upload equipment photo</span>
                <span className="text-xs text-slate-500">JPG, PNG or other image format · Max 5 MB</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={selectPhoto}
                  className="hidden"
                />
              </label>
            )}

            {preview && (
              <label className="inline-block mt-3 text-sm text-[#16D6C2] cursor-pointer">
                Change photo
                <input type="file" accept="image/*" onChange={selectPhoto} className="hidden" />
              </label>
            )}
          </div>

          <h3 className="text-lg font-semibold text-[#16D6C2] pt-3">
            Pickup location
          </h3>

          <div className="grid md:grid-cols-3 gap-4">
            {['city', 'state', 'country'].map(field => (
              <div key={field}>
                <label className="block mb-2 capitalize">{field} *</label>
                <input required name={field} value={form[field]}
                  onChange={update} className={inputClass}
                  placeholder={field === 'country' ? 'India' : field} />
              </div>
            ))}
          </div>

          {message && (
            <p className="text-sm text-[#16D6C2]">{message}</p>
          )}

          <button disabled={loading}
            className="w-full rounded-xl bg-[#16D6C2] text-[#090D18] font-bold p-4 disabled:opacity-50">
            {loading ? 'Uploading and submitting...' : 'Submit Donation for NGO Review'}
          </button>
        </form>
      </div>
    </div>
  )
}
