import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Machinery from './pages/Machinery'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Davos from './pages/Davos'
import NotFound from './pages/NotFound'

export default function App({ Router = BrowserRouter }) {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="machinery" element={<Machinery />} />
          <Route path="projects" element={<Projects />} />
          <Route path="davos" element={<Davos />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}
