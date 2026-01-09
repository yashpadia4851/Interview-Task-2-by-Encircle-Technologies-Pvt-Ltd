import './App.css'
import safariLogo from './assets/safari-lodge-logo.png'
import leopardBg from './assets/leopard-in-grass.png'
import hamburgerIcon from './assets/group-1421.svg'

function App() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${leopardBg})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-grey"></div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-8 py-6">
          {/* Logo */}
          <div className="flex items-center">
            <img src={safariLogo} alt="Safari Lodge" className="logo" />
          </div>

          {/* Right side - Nav Links, Menu & Book Now */}
          <div className="flex items-center gap-8">
            {/* Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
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
            />

            {/* Book Now Button */}
            <a href="#book" className="btn-book-now">
              BOOK NOW
            </a>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center min-h-[calc(100vh-100px)] px-8 lg:px-16">
          {/* Watch Full Video */}
          <div className="mb-12">
            <a href="#video" className="watch-video-link">
              WATCH FULL VIDEO
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          

          {/* Main Heading */}
          <div className="max-w-2xl">
            <h1 className="hero-heading text-4xl md:text-5xl lg:text-6xl mb-8">
              Welcome to <em>Safari</em> Your Home Away from Home in the <em>Okavango</em> Delta
            </h1>

            {/* Description */}
            <p className="font-alegreya-sans text-white/90 text-sm leading-relaxed mb-8 max-w-xl">
              Safari represents the culmination of a dream shared by three people with a passion for Africa. Together, they have created an ecotourism destination that seamlessly blends luxury in Botswana, and their commitment to not just creating memorable safari experiences, but having a positive impact on local communities.
            </p>

            {/* Our Story Link */}
            <a href="#story" className="nav-text text-sm inline-flex items-center gap-2 border-b border-white pb-1">
              OUR STORY
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
