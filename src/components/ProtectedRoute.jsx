
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ProtectedRoute({ children, role }) {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true

    async function checkAccess() {
      const { data: { user }, error } = await supabase.auth.getUser()

      if (error || !user) {
        if (active) setStatus('unauthorized')
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (!active) return

      if (profileError || !profile || profile.role !== role) {
        setStatus('unauthorized')
        return
      }

      setStatus('authorized')
    }

    checkAccess()

    return () => {
      active = false
    }
  }, [role])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#090D18] text-white flex items-center justify-center">
        Checking access...
      </div>
    )
  }

  if (status === 'unauthorized') {
    return <Navigate to={role === 'ngo' ? '/ngo/login' : '/login'} replace />
  }

  return children
}
