import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Hero from './sections/Hero'
import About from './sections/About'
import Products from './sections/Products'
import Manufacturing from './sections/Manufacturing'
import Infrastructure from './sections/Infrastructure'
import Quality from './sections/Quality'
import Stats from './sections/Stats'
import Presence from './sections/Presence'
import Milestones from './sections/Milestones'
import Clients from './sections/Clients'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Manufacturing />
        <Infrastructure />
        <Quality />
        <Stats />
        <Presence />
        <Milestones />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
