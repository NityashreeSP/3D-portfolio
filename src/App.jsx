import React from 'react'
import Hero from './sections/Hero.jsx'
import ShowcaseSection from './sections/ShowcaseSection.jsx'
import NavBar from './components/NavBar.jsx'
import FeatureCards from './sections/FeatureCards.jsx'
import ExperienceSections from './sections/ExperienceSections.jsx'
import TechStack from './sections/TechStack.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import About from './sections/About.jsx'
import Certificates from './sections/Certificates.jsx'

const App = () => {
  return (
    <>
<NavBar/>
<About/>
    <Hero />
    <ShowcaseSection/>
    <FeatureCards/>
    <ExperienceSections/>
    <TechStack/>
    <Certificates/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App;
