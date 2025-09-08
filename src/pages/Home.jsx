import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Hero from '../components/Hero'
import { Categories } from "../assets/mockData"

function Home() {
  return (
    <>
      <Navbar />
      <Hero name='Home' />
      <Footer />
    </>
  )
}

export default Home

