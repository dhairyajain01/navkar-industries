import { useEffect, useState } from 'react'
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
import ProductPage from './pages/ProductPage'
import LocationPage from './pages/LocationPage'
import { getProductBySlug } from './data/products'
import { HOME_SEO, applyRouteMeta } from './utils/seo'

function normalizePath(p) {
  if (!p || p === '/') return '/';
  return p.endsWith('/') ? p.slice(0, -1) : p;
}

function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const productMatch = pathname.startsWith('/products/')
    ? getProductBySlug(pathname.replace('/products/', ''))
    : null;
  const isLocationPage = pathname === '/udaipur-manufacturing-plant';

  useEffect(() => {
    if (!productMatch && !isLocationPage) {
      applyRouteMeta(HOME_SEO);
    }
  }, [productMatch, isLocationPage]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {productMatch ? (
          <ProductPage product={productMatch} />
        ) : isLocationPage ? (
          <LocationPage />
        ) : (
          <>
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
          </>
        )}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
