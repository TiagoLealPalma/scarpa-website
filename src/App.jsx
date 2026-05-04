import { Routes, Route } from 'react-router-dom'
import LandingF from './pages/LandingF'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingF />} />
    </Routes>
  )
}

export default App
