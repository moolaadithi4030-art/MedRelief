import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { ArrowLeft, Bell, CheckCheck, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function loadNotifications() {
    setLoading(true)
    setMessage('')

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      navigate('/login')
      return
    }

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('recipient_id', user.id)
      .order('created_at', { ascending: false })

    if (error) setMessage(error.message)
    else setNotifications(data || [])

    setLoading(false)
  }

  useEffect(() => {
    loadNotifications()
  }, [])

  async function markAsRead(id) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', id)

    if (error) setMessage(error.message)
    else {
      setNotifications(previous =>
        previous.map(item =>
          item.id === id ? { ...item, is_read: true } : item
        )
      )
    }
  }

  async function markAllRead() {
    const { data: { user } } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('recipient_id', user.id)
      .eq('is_read', false)

    if (error) setMessage(error.message)
    else loadNotifications()
  }

  return (
    <div className="min-h-screen bg-[#090D18] text-[#F0F4FA] p-6 md:p-10">
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-[#16D6C2] mb-8"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="flex flex-wrap justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Notifications</h1>
          <p className="text-slate-400">
            Stay updated on your MedRelief activity.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="flex items-center gap-2 text-[#16D6C2]"
        >
          <CheckCheck size={18} /> Mark all as read
        </button>
      </div>

      {message && <p className="text-red-400 mb-5">{message}</p>}

      {loading ? (
        <p>Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <div className="bg-[#121B2B] border border-[#26364B] rounded-2xl p-10 text-center">
          <Bell size={40} className="mx-auto text-[#16D6C2] mb-4" />
          <p>No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map(item => (
            <div
              key={item.id}
              className={`bg-[#121B2B] border rounded-2xl p-5 flex gap-4 ${
                item.is_read
                  ? 'border-[#26364B]'
                  : 'border-[#16D6C2]/50'
              }`}
            >
              <Bell className="text-[#16D6C2] shrink-0 mt-1" />

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <h2 className="font-bold">{item.title}</h2>
                  {!item.is_read && (
                    <span className="text-xs text-[#16D6C2]">NEW</span>
                  )}
                </div>

                <p className="text-slate-400 text-sm mt-2">
                  {item.message}
                </p>

                <p className="text-slate-500 text-xs mt-3">
                  {new Date(item.created_at).toLocaleString()}
                </p>

                {!item.is_read && (
                  <button
                    onClick={() => markAsRead(item.id)}
                    className="text-[#16D6C2] text-sm mt-3"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={loadNotifications}
        className="mt-8 flex items-center gap-2 text-slate-400"
      >
        <RefreshCw size={16} /> Refresh
      </button>
    </div>
  )
}