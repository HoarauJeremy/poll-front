import { BrowserRouter, Routes, Route, useParams, Navigate } from 'react-router-dom'
import CreatePoll from './components/CreatePoll'
import VotePoll from './components/VotePoll'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import JoinPoll from './components/JoinPoll'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  return token ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/create" element={<PrivateRoute><CreatePoll /></PrivateRoute>} />
        <Route path="/" element={<JoinPoll />} />
        <Route path="/poll/:code" element={<PollPage />} />
      </Routes>
    </BrowserRouter>
  )
}

function PollPage() {
  const { code } = useParams<{ code: string }>()
  return (
    <>
      <h1 className="text-3xl font-bold underline max-w-xs leading-10 tracking-tight text-black dark:text-zinc-50">
        Poll
      </h1>
      <VotePoll code={code!} />
    </>
  )
}

