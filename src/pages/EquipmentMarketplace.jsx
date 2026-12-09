
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import {
  Search, Package, ArrowLeft, RefreshCw,
  SlidersHorizontal, X, ImageOff
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const categories = [
  'Walking and Moving',
  'Breathing Support',
  'Checking Health',
  'Beds and Comfort',
  'Patient Care',
  'Other / Not Sure'
]

function getSimpleCategory(category) {
  const oldNames = {
    'Mobility Aids': 'Walking and Moving',
    'Respiratory Equipment': 'Breathing Support',
    'Monitoring Equipment': 'Checking Health',
    'Hospital Furniture': 'Beds and Comfort'
  }

  return oldNames[category] || category
}

export default function EquipmentMarketplace() {
  const [equipment, setEquipment] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function loadEquipment() {
    setLoading(true)
    setMessage('')

    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .eq('status', 'available')
      .order('created_at', { ascending: false })

    if (error) {
      setMessage(error.message)
    } else {
      setEquipment(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    loadEquipment()
  }, [])

  const cities = [
    ...new Set(
      equipment.map(item => item.city).filter(Boolean)
    )
  ].sort()

  const filtered = equipment.filter(item => {
    const simpleCategory = getSimpleCategory(item.category)

    const matchesSearch = [
      item.equipment_name,
      item.category,
      simpleCategory,
      item.description,
      item.city
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      !category || simpleCategory === category

    const matchesCity =
      !city || item.city === city

    return matchesSearch && matchesCategory && matchesCity
  })

  function clearFilters() {
    setSearch('')
    setCategory('')
    setCity('')
  }

  const inputClass =
    'w-full rounded-xl bg-[#090D18] border border-[#26364B] p-3 text-white outline-none focus:border-[#16D6C2]'

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">

      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-2">
        Equipment Marketplace
      </h1>

      <p className="text-slate-400 mb-8">
        Find the equipment you need. Browse by purpose, name or location.
      </p>

      {/* Search and filters */}
      <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-5 mb-8">

        <div className="flex items-center gap-3 mb-5">
          <SlidersHorizontal className="text-[#16D6C2]" />
          <h2 className="font-semibold text-lg">
            Find equipment easily
          </h2>
        </div>

        <div className="mb-5">
          <label className="block mb-2 text-sm text-slate-300">
            Search by equipment name
          </label>

          <div className="flex items-center gap-3 bg-[#090D18] border border-[#26364B] rounded-xl px-4 py-3">
            <Search className="text-[#16D6C2]" size={20} />

            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Try wheelchair, oxygen machine, BP monitor..."
              className="bg-transparent outline-none w-full text-white"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 text-sm text-slate-300">
              What kind of help do you need?
            </label>

            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className={inputClass}
            >
              <option value="">All equipment categories</option>
              <option value="Walking and Moving">Walking and Moving – wheelchairs, walkers</option>
              <option value="Breathing Support">Breathing Support – oxygen machines, nebulizers</option>
              <option value="Checking Health">Checking Health – BP monitors, thermometers</option>
              <option value="Beds and Comfort">Beds and Comfort – hospital beds, mattresses</option>
              <option value="Patient Care">Patient Care – patient lifts, commode chairs</option>
              <option value="Other / Not Sure">Other / Not Sure</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm text-slate-300">
              Choose your city
            </label>

            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className={inputClass}
            >
              <option value="">All cities</option>

              {cities.map(itemCity => (
                <option key={itemCity} value={itemCity}>
                  {itemCity}
                </option>
              ))}
            </select>
          </div>

        </div>

        <button
          onClick={clearFilters}
          className="mt-5 flex items-center gap-2 text-[#16D6C2] text-sm"
        >
          <X size={16} /> Clear all filters
        </button>
      </div>

      {message && (
        <p className="text-red-400 mb-5">{message}</p>
      )}

      {loading ? (
        <p>Loading equipment...</p>
      ) : filtered.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-10 text-center">
          <Package size={40} className="mx-auto text-[#16D6C2] mb-4" />

          <p className="text-slate-300">
            No matching equipment found.
          </p>

          <p className="text-slate-500 text-sm mt-2">
            Try changing your search or clearing the filters.
          </p>
        </div>
      ) : (
        <>
          <p className="text-slate-400 mb-5">
            {filtered.length} equipment item(s) available
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filtered.map(item => (
              <div
                key={item.id}
                className="bg-[#121B2B] border border-[#26364B] rounded-2xl overflow-hidden hover:border-[#16D6C2] transition"
              >

                {/* Consistent 4:3 equipment image */}
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.equipment_name}
                    className="w-full aspect-[4/3] object-contain bg-[#0D1523]"
                    onError={e => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <div className="w-full aspect-[4/3] flex items-center justify-center bg-[#0D1523]">
                    <ImageOff
                      size={42}
                      className="text-[#16D6C2]"
                    />
                  </div>
                )}

                <div className="p-6">

                  <h2 className="text-xl font-bold mb-2">
                    {item.equipment_name}
                  </h2>

                  <p className="text-[#16D6C2] mb-4">
                    {getSimpleCategory(item.category)}
                  </p>

                  <p className="text-slate-400 text-sm mb-5">
                    {item.description || 'No description available.'}
                  </p>

                  <div className="text-sm text-slate-300 space-y-2">
                    <p>
                      Condition: {item.condition || 'Not specified'}
                    </p>

                    <p>
                      Location: {
                        [item.city, item.state, item.country]
                          .filter(Boolean).join(', ')
                      }
                    </p>
                  </div>

                  <button
                    onClick={() => navigate('/request-equipment', {
                      state: { equipment: item }
                    })}
                    className="w-full mt-6 bg-[#16D6C2] text-[#090D18] font-bold rounded-xl py-3 hover:opacity-90"
                  >
                    Request Equipment
                  </button>

                </div>
              </div>
            ))}

          </div>
        </>
      )}

      <button
        onClick={loadEquipment}
        className="mt-8 flex items-center gap-2 text-slate-400"
      >
        <RefreshCw size={16} /> Refresh Equipment
      </button>

    </div>
  )
}
