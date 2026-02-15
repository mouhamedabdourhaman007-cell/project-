import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import FeatureGrid from "./components/FeatureGrid"
import Pricing from "./components/Pricing"
import FAQ from "./components/FAQ"
import ContactForm from "./components/ContactForm"
import Footer from "./components/Footer"
import BackToTop from "./components/BackToTop"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureGrid />
      <Pricing />
      <FAQ />
      <ContactForm />
      <Footer />
      <BackToTop />
    </>
  )
}

export default App