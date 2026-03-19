'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

type Profile = {
  id: string
  email: string
  plan: 'free' | 'pro'
  generation_count: number
  created_at: string
}

type AuthContextValue = {
  user: User | null
  profile: Profile | null
  loading: boolean
  error: string | null
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  loading: true,
  error: null,
  signOut: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchProfile = useCallback(async (userId: string, retryCount = 0) => {
    const { data, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (profileError || !data) {
      if (retryCount === 0) {
        // Retry once after 500ms (handle trigger race condition on first login)
        setTimeout(() => fetchProfile(userId, 1), 500)
        return
      }
      // After retry, insert a default profile row
      const { data: inserted } = await supabase
        .from('profiles')
        .insert({ id: userId, email: user?.email ?? '' })
        .select()
        .single()
      setProfile(inserted ?? null)
      if (!inserted) setError('Could not load profile')
    } else {
      setProfile(data as Profile)
    }
  }, [supabase, user?.email])

  useEffect(() => {
    // Initial session check
    supabase.auth.getUser().then(({ data: { user: initialUser } }) => {
      setUser(initialUser)
      if (initialUser) fetchProfile(initialUser.id)
      setLoading(false)
    })

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null
      setUser(currentUser)

      if (event === 'SIGNED_IN' && currentUser) {
        fetchProfile(currentUser.id)
      } else if (event === 'SIGNED_OUT') {
        setProfile(null)
        setError(null)
      }
      // TOKEN_REFRESHED: don't refetch profile
    })

    return () => subscription.unsubscribe()
  }, [supabase, fetchProfile])

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, error, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
