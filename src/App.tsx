import { Route, Routes } from 'react-router-dom'
import { DebateBridge } from './DebateBridge'
import { InvalidLink } from './InvalidLink'

export default function App() {
  return (
    <Routes>
      <Route path="/d/:taglineId" element={<DebateBridge />} />
      <Route path="/d" element={<InvalidLink />} />
      <Route path="/" element={<InvalidLink />} />
      <Route path="*" element={<InvalidLink />} />
    </Routes>
  )
}
