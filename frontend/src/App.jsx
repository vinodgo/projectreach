import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Mission from './pages/Mission'
import Resources from './pages/Resources'
import Journal from './pages/Journal'
import StudentHealth from './pages/StudentHealth'
import Tools from './pages/Tools'
import AdviceWall from './pages/AdviceWall'
import Admin from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin route — no navbar/footer */}
        <Route path="/admin" element={<Admin />} />

        {/* Main site */}
        <Route path="/*" element={
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/mission" element={<Mission />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/student-health" element={<StudentHealth />} />
              <Route path="/tools" element={<Tools />} />
              <Route path="/advice-wall" element={<AdviceWall />} />
            </Routes>
            <Footer />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}
