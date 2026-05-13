import { useState, useEffect, useRef } from 'react'
import { api } from '../lib/api'
import { getSessionId } from '../lib/session'

interface Option {
  id: number
  label: string
  order: number
  count?: number
}

interface PollData {
  id: number
  title: string
  status: string
  options: Option[]
}

interface Results {
  total: number
  results: Option[]
}

export default function VotePoll({ code }: { code: string }) {
  const [poll, setPoll] = useState<PollData | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [results, setResults] = useState<Results | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  /* useEffect(() => {
    api.get<PollData>(`/polls/${code}`)
      .then(setPoll)
      .catch(() => setError('Sondage introuvable.'))
      .finally(() => setLoading(false))
  }, [code]) */

  useEffect(() => {
  api.get<any>(`/polls/${code}`)
    .then((res) => {
      console.log(res)
      setPoll(res.data)
    })
    .catch(() => setError('Sondage introuvable.'))
    .finally(() => setLoading(false))
}, [code])

  /* useEffect(() => {
    if (!hasVoted) return
    // const fetchResults = () => {
    //   api.get<Results>(`/polls/${code}/results`).then(setResults)
    // }
    const fetchResults = () => {
      api.get<any>(`/polls/${code}/results`).then((res) => setResults(res.data))
    }
    fetchResults()
    intervalRef.current = setInterval(fetchResults, 3000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [hasVoted, code]) */

  const handleVote = async () => {
    if (selected === null) return
    try {
      await api.post(`/polls/${code}/votes`, {
        optionId: selected,
        sessionId: getSessionId(),
      })
      setHasVoted(true)
    } catch (e: any) {
      if (e?.message === 'Already voted') {
        setHasVoted(true)
      } else {
        setError('Erreur lors du vote.')
      }
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <p className="text-sm text-gray-500">Chargement...</p>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <p className="text-sm text-red-500">{error}</p>
    </div>
  )

  if (!poll) return null

    return (
    <div className="min-h-screen w-full bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-300 rounded-2xl overflow-hidden">
        <div className="p-4 space-y-3">

          <div className="bg-white rounded-xl px-4 py-3">
            <p className="text-sm text-gray-700">{poll.title}</p>
          </div>

          {hasVoted ? (
            <div className="bg-white rounded-xl px-4 py-6 flex flex-col items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <p className="text-sm text-gray-600 font-medium">Vote enregistré !</p>
              <p className="text-xs text-gray-400">Merci pour votre participation.</p>
            </div>
          ) : (
            poll.options
              .sort((a, b) => a.order - b.order)
              .map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelected(opt.id)}
                  className="w-full flex items-center justify-between bg-white rounded-xl px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                >
                  <p className="text-sm text-gray-700 flex-1 pr-3">{opt.label}</p>
                  <div className={`w-7 h-7 rounded-lg border-2 flex-shrink-0 transition-colors ${
                    selected === opt.id
                      ? 'bg-gray-600 border-gray-600'
                      : 'border-gray-300 bg-gray-100'
                  }`} />
                </button>
              ))
          )}
        </div>

        {!hasVoted && (
          <div className="p-4 pt-2">
            <button
              onClick={handleVote}
              disabled={selected === null}
              className="w-full bg-gray-400 hover:bg-gray-500 disabled:opacity-40 text-white rounded-xl py-3 text-sm font-medium transition-colors"
            >
              Voter
            </button>
          </div>
        )}

      </div>
    </div>
  )
}