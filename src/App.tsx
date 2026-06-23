import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { ServicesPage } from './pages/Services'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp'
import { EngineeringBlogPost } from './blog/pages/EngineeringBlogPost'

import { ServiceDetail } from './pages/ServiceDetail'

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-background text-primary transition-colors duration-500 dark:bg-slate-950 dark:text-white overflow-x-hidden">
        <Navbar />
        <main className="relative w-full overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/blog/engineering/:id" element={<EngineeringBlogPost />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  )
}

export default App
