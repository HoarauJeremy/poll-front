import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function JoinPoll() {
  const [code, setCode] = useState('')
  const navigate = useNavigate()

  const handleJoin = () => {
    const clean = code.trim().toUpperCase()
    if (!clean) return
    navigate(`/poll/${clean}`)
  }

  return (
    <div className="min-h-screen w-full bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-300 rounded-2xl overflow-hidden">
        <div className="p-4 space-y-3">

          <input
            type="text"
            placeholder="Code du sondage"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
            maxLength={6}
            className="w-full bg-white rounded-xl px-4 py-3 text-sm text-gray-700 outline-none font-mono tracking-widest uppercase"
          />

        </div>
      </div>
    </div>
  )
}