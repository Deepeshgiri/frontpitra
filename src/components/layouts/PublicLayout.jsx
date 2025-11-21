import Navbar from '../shared/Navbar'
import Footer from '../shared/Footer'

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  )
}