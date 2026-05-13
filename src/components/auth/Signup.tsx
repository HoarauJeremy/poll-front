import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../../lib/api'

interface AuthResponse {
  token: string
}

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!email || !password) { setError('Veuillez remplir tous les champs.'); return }

    setLoading(true)
    setError('')

    try {
      const data = await api.post<any>('/auth/signup', { email, password })
    //   const token = data.token?.value ?? data.token
      const token = data.data.token?.value ?? data.data.token
      localStorage.setItem('token', token)
      navigate('/')
    } catch (e: any) {
      const msg = e?.errors?.[0]?.message
      setError(msg ?? 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-300 rounded-2xl overflow-hidden">
        <div className="p-4 space-y-3">

          <p className="text-sm font-medium text-gray-600 px-1">Créer un compte</p>

          {error && (
            <p className="text-xs text-red-500 px-1">{error}</p>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white rounded-xl px-4 py-3 text-sm text-gray-700 outline-none"
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            className="w-full bg-white rounded-xl px-4 py-3 text-sm text-gray-700 outline-none"
          />

        </div>

        <div className="p-4 pt-2 space-y-2">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gray-400 hover:bg-gray-500 disabled:opacity-40 text-white rounded-xl py-3 text-sm font-medium transition-colors"
          >
            {loading ? 'Inscription...' : "S'inscrire"}
          </button>

          <p className="text-xs text-center text-gray-500">
            Déjà un compte ?{' '}
            <Link to="/login" className="underline hover:text-gray-700">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}