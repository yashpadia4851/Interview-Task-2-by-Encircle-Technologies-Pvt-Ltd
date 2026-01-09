import { useState } from 'react'
import './App.css'
import safariLogo from './assets/safari-lodge-logo.png'
import hamburgerIcon from './assets/group-1421.svg'
import ImpactSection from './components/ImpactSection'
import GallerySection from './components/GallerySection'
import MobileMenu from './components/MobileMenu'

const heroVideoUrl = "https://rare-earth.fra1.cdn.digitaloceanspaces.com/short-videos/Rare%20Earth%20Global%20Hero%20Clip.mp4"

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleMenuOpen = () => {
    setIsMenuOpen(true)
  }

  const handleMenuClose = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Mobile Menu */}
      <MobileMenu isOpen={isMenuOpen} onClose={handleMenuClose} />

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full absolute top-0 left-0 z-[3] object-cover"
        >
          <source
            src={heroVideoUrl}
            type="video/mp4"
            className="w-full h-full object-cover block"
          />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-8 py-6">
          {/* Logo */}
          <div className="flex items-center">
            <img src={safariLogo} alt="Safari Lodge" className="logo" />
          </div>

          {/* Right side - Nav Links, Menu & Book Now */}
          <div className="flex items-center gap-8">
            {/* Navigation Links */}
            <div className="hidden sm:flex items-center gap-8">
              <a href="#accommodation" className="nav-text">
                ACCOMMODATION
              </a>
              <a href="#experiences" className="nav-text">
                EXPERIENCES
              </a>
              <a href="#safari" className="nav-text">
                SAFARI
              </a>
              <a href="#wellness" className="nav-text">
                WELLNESS RETREAT
              </a>
            </div>

            {/* Hamburger Menu */}
            <img
              src={hamburgerIcon}
              alt="Menu"
              className="hamburger-icon cursor-pointer"
              onClick={handleMenuOpen}
            />

            {/* Book Now Button */}
            <a href="#book" className="btn-book-now">
              BOOK NOW
            </a>
          </div>
        </nav>

        {/* Watch Full Video - Centered in middle */}
        <div className="absolute left-8 sm:left-16 top-[40%] -translate-y-1/2 z-10">
          <a href="#video" className="watch-video-link">
            WATCH FULL VIDEO
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Hero Content - Bottom section */}
        <div className="relative z-10 flex flex-col justify-end min-h-screen px-8 sm:px-16 sm:pb-16 pt-32">
          {/* Main Heading */}
          <div className="max-w-2xl">
            <h1 className="hero-heading">
              Welcome to <em>Safari</em> Your Home Away from Home in the <em>Okavango</em> Delta
            </h1>

            {/* Description Container - Left offset 191px on desktop only */}
            <div className="sm:ml-27.75">
              {/* Horizontal Line */}
              <div className="hero-description-line"></div>

              {/* Description */}
              <p className="hero-description">
                Safari represents the culmination of a dream shared by three people with a passion for Africa. Together, they have created an ecotourism destination that seamlessly blends luxury in Botswana, and their commitment to not just creating memorable safari experiences, but having a positive impact on local communities.
              </p>

              {/* Our Story Link */}
              <a href="#story" className="our-story-link">
                OUR STORY
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <ImpactSection />

      {/* Gallery Section */}
      <GallerySection />
    </>
  )
}

export default App
