import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MobileInquiryBar } from '@/components/layout/MobileInquiryBar'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { HomePage } from '@/pages/HomePage'
import { ImpressumPage } from '@/pages/ImpressumPage'
import { DatenschutzPage } from '@/pages/DatenschutzPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function DocumentLanguage() {
  const location = useLocation()

  useEffect(() => {
    document.documentElement.lang = 'de'
    document.documentElement.dir = 'ltr'
    document.body.dataset.route = location.pathname
  }, [location.pathname])

  return null
}

export default function App() {
  return (
    <>
      <DocumentLanguage />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="/datenschutz" element={<DatenschutzPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileInquiryBar />
    </>
  )
}
