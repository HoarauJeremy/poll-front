import { useState } from 'react'
import { api } from '../lib/api'

interface Poll {
  id: number
  code: string
  title: string
}

export default function CreatePoll() {
  const [title, setTitle] = useState('')
  const [options, setOptions] = useState(['', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [poll, setPoll] = useState<Poll | null>(null)
  const [copied, setCopied] = useState(false)

  const addOption = () => {
    if (options.length < 8) setOptions([...options, ''])
  }

  const removeOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const updateOption = (index: number, value: string) => {
    const updated = [...options]
    updated[index] = value
    setOptions(updated)
  }

  const handleSubmit = async () => {
    const cleanOptions = options.map((o) => o.trim()).filter(Boolean)
    if (!title.trim()) { setError('Veuillez saisir une question.'); return }
    if (cleanOptions.length < 2) { setError('Veuillez saisir au moins 2 options.'); return }

    setLoading(true)
    setError('')

    try {
      const response = await api.post<any>('/polls', {
        title: title.trim(),
        options: cleanOptions,
      })
      setPoll(response.data)
    } catch (e: any) {
      setError(e?.message ?? 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  const copyCode = () => {
    if (!poll) return
    navigator.clipboard.writeText(poll.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (poll) return (
    <div className="min-h-screen w-full bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-300 rounded-2xl p-6 space-y-4">
        <p className="text-sm text-gray-600">Sondage créé avec succès !</p>
        <p className="text-sm font-medium text-gray-700">{poll.title}</p>
        <div className="bg-white rounded-xl px-4 py-3 flex items-center justify-between">
          <span className="font-mono text-lg tracking-widest text-gray-700">{poll.code}</span>
          <button
            onClick={copyCode}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            {copied ? 'Copié !' : 'Copier'}
          </button>
        </div>
        <button
          onClick={() => { setPoll(null); setTitle(''); setOptions(['', '']) }}
          className="w-full bg-gray-400 hover:bg-gray-500 text-white rounded-xl py-3 text-sm font-medium transition-colors"
        >
          Nouveau sondage
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-300 rounded-2xl overflow-hidden">
        <div className="p-4 space-y-3">

          {error && (
            <p className="text-xs text-red-500 px-1">{error}</p>
          )}

          <input
            type="text"
            placeholder="Votre question..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white rounded-xl px-4 py-3 text-sm text-gray-700 outline-none"
          />

          {options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2 bg-white rounded-xl px-4 py-3">
              <input
                type="text"
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                className="flex-1 text-sm text-gray-700 outline-none"
              />
              {options.length > 2 && (
                <button
                  onClick={() => removeOption(i)}
                  className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-300 transition-colors"
                >
                  ×
                </button>
              )}
            </div>
          ))}

          {options.length < 8 && (
            <button
              onClick={addOption}
              className="w-full bg-white rounded-xl py-3 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"
            >
              <span className="text-xl">+</span>
            </button>
          )}
        </div>

        <div className="p-4 pt-2">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gray-400 hover:bg-gray-500 disabled:opacity-40 text-white rounded-xl py-3 text-sm font-medium transition-colors"
          >
            {loading ? 'Création...' : 'Créer le sondage'}
          </button>
        </div>
      </div>
    </div>
  )
}