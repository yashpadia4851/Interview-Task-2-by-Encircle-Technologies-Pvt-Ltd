import { useEffect, useState } from 'react'
import safariLogoDark from '../assets/Group 1543.png'
import massageScene from '../assets/massage-scene.jpg'
import safariTent from '../assets/safari-tent-interior.jpg'
import luxurySuite from '../assets/luxury-suite-interior.jpg'
import childCats from '../assets/child-cats-cradle.jpg'
import leopard from '../assets/leopard-in-grass.png'
import car from '../assets/car.jpg'

// Map navigation items to their images
const navImages = {
  accommodation: luxurySuite,
  experiences: safariTent,
  safari: leopard,
  wellness: massageScene,
  foundation: childCats,
  impact: car
}

function MobileMenu({ isOpen, onClose }) {
  const [activeImage, setActiveImage] = useState('wellness')

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleMouseEnter = (key) => {
    setActiveImage(key)
  }

  return (
    <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`}>
      {/* Menu Content */}
      <div className="mobile-menu-content">
        {/* Header */}
        <div className="mobile-menu-header">
          {/* Logo */}
          <img
            src={safariLogoDark}
            alt="Safari Lodge"
            className="mobile-menu-logo"
          />

          {/* Right side - Book Now & Close */}
          <div className="mobile-menu-header-right">
            <a href="#book" className="mobile-menu-book-now">
              BOOK NOW
            </a>

            {/* Close Icon */}
            <button
              onClick={onClose}
              className="mobile-menu-close"
              aria-label="Close menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mobile-menu-close-icon"
              >
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="mobile-menu-main">
          {/* Left - Navigation Links */}
          <div className="mobile-menu-nav">
            <button
              className={`mobile-menu-link ${activeImage === 'accommodation' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('accommodation')}
            >
              Accommodation
            </button>
            <button
              className={`mobile-menu-link ${activeImage === 'experiences' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('experiences')}
            >
              Experiences
            </button>
            <button
              className={`mobile-menu-link ${activeImage === 'safari' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('safari')}
            >
              Safari
            </button>
            <button
              className={`mobile-menu-link ${activeImage === 'wellness' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('wellness')}
            >
              Wellness Retreat
            </button>
            <button
              className={`mobile-menu-link ${activeImage === 'foundation' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('foundation')}
            >
              Foundation
            </button>
            <button
              className={`mobile-menu-link ${activeImage === 'impact' ? 'active' : ''}`}
              onClick={onClose}
              onMouseEnter={() => handleMouseEnter('impact')}
            >
              Impact
            </button>
          </div>

          {/* Right - Image Section (hidden on mobile) */}
          <div className="mobile-menu-image-section">
            <img
              src={navImages[activeImage]}
              alt={activeImage}
              className="mobile-menu-image"
            />
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mobile-menu-bottom">
          <div className="mobile-menu-bottom-links">
            <a href="#story">OUR STORY</a>
            <a href="#destination">DESTINATION</a>
            <a href="#offers">OFFERS</a>
            <a href="#rates">RATES</a>
            <a href="#faq">FAQ</a>
            <a href="#gallery">GALLERY</a>
            <a href="#blog">BLOG</a>
            <a href="#contact">CONTACT US</a>
          </div>

          {/* Social Icons */}
          <div className="mobile-menu-social">
            <a href="#facebook" aria-label="Facebook">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.39703 17.9978V9.80078H9.16203L9.57303 6.59178H6.39703V4.54778C6.39703 3.62178 6.65503 2.98778 7.98403 2.98778H9.66803V0.126781C8.84866 0.0395498 8.02513 -0.00265766 7.20103 -0.00021874C4.75703 -0.00021874 3.07903 1.49178 3.07903 4.23078V6.58578H0.332031V9.79478H3.08503V17.9978H6.39703Z" fill="#4C4A44"/>
              </svg>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 1.62C11.403 1.62 11.688 1.629 12.637 1.674C13.5142 1.71049 13.9908 1.84825 14.3078 1.9647C14.6809 2.1069 15.0227 2.32117 15.3128 2.5941C15.5988 2.88164 15.8137 3.23201 15.9431 3.6162C16.0617 3.9306 16.1994 4.4109 16.2338 5.2881C16.2788 6.237 16.2878 6.522 16.2878 8.925C16.2878 11.328 16.2788 11.6139 16.2338 12.5619C16.1985 13.4391 16.0617 13.9194 15.9431 14.2338C15.8024 14.6068 15.5881 14.9486 15.3151 15.2387C15.0275 15.5117 14.6857 15.7261 14.3128 15.8668C13.9984 15.9853 13.518 16.1231 12.6408 16.1575C11.6919 16.2025 11.4078 16.2115 9.00377 16.2115C6.59977 16.2115 6.31477 16.2025 5.36677 16.1575C4.48957 16.1222 4.00927 15.9853 3.69487 15.8668C3.32181 15.7261 2.97995 15.5118 2.68987 15.2387C2.41683 14.9486 2.20256 14.6068 2.06227 14.2338C1.94377 13.9194 1.80577 13.4391 1.77127 12.5619C1.72627 11.6139 1.71727 11.328 1.71727 8.925C1.71727 6.522 1.72627 6.237 1.77127 5.2881C1.80667 4.4109 1.94377 3.9306 2.06227 3.6162C2.19577 3.23021 2.41597 2.88171 2.68987 2.5941C2.97741 2.32105 3.31924 2.10679 3.69217 1.9665C4.00657 1.8471 4.48687 1.7094 5.36407 1.675C6.31297 1.63 6.59797 1.621 9.00097 1.621M9.00097 0C6.55597 0 6.24847 0.0108 5.28877 0.0558C4.32817 0.102 3.66937 0.2448 3.09397 0.4554C2.49358 0.6716 1.9498 1.01952 1.49977 1.4751C1.04418 1.92513 0.696266 2.46888 0.479969 3.0693C0.269369 3.648 0.126569 4.3032 0.0803687 5.2638C0.0341687 6.2235 0.0233688 6.531 0.0233688 8.976C0.0233688 11.421 0.0341687 11.7285 0.0791687 12.6882C0.125369 13.6488 0.268169 14.3076 0.478769 14.8827C0.695066 15.4831 1.04298 16.0269 1.49857 16.4769C1.94863 16.9324 2.4924 17.2803 3.09277 17.4966C3.67147 17.7072 4.32667 17.85 5.28757 17.8962C6.24727 17.9424 6.55477 17.952 8.99977 17.952C11.4448 17.952 11.7523 17.9412 12.712 17.8962C13.6726 17.85 14.3314 17.7072 14.9068 17.4966C15.5067 17.2795 16.0501 16.9313 16.4998 16.4757C16.9553 16.0256 17.3032 15.4819 17.5195 14.8815C17.7301 14.3028 17.8729 13.6476 17.9191 12.687C17.9653 11.7273 17.9761 11.4198 17.9761 8.9748C17.9761 6.5298 17.9653 6.2223 17.9203 5.2626C17.8741 4.302 17.7313 3.6432 17.5207 3.0678C17.3044 2.46741 16.9565 1.92367 16.501 1.47361C16.0509 1.01806 15.5072 0.670149 14.9068 0.4539C14.328 0.2433 13.6729 0.1005 12.712 0.0543C11.7523 0.0093 11.4448 -0.0015 8.99977 -0.0015" fill="#4C4A44"/>
                <path d="M9.00098 4.3218C8.0791 4.3218 7.17798 4.59514 6.41103 5.10713C5.64408 5.61912 5.04539 6.34689 4.69103 7.19796C4.33668 8.04903 4.24227 8.98484 4.41961 9.88773C4.59695 10.7906 5.03794 11.6196 5.68972 12.2714C6.3415 12.9231 7.17045 13.3641 8.07334 13.5415C8.97623 13.7188 9.91204 13.6244 10.7631 13.27C11.6142 12.9157 12.342 12.317 12.8539 11.55C13.3659 10.7831 13.6393 9.88197 13.6393 8.96008C13.6393 7.72935 13.1505 6.54896 12.2723 5.67075C11.394 4.79254 10.2137 4.3038 8.98298 4.3038M8.98298 12.0038C8.38134 12.0038 7.79304 11.825 7.28957 11.4894C6.78609 11.1538 6.38971 10.6762 6.14979 10.1155C5.90987 9.55488 5.83686 8.93595 5.93945 8.33751C6.04204 7.73907 6.31574 7.1872 6.72535 6.75695C7.13496 6.32671 7.66251 6.0368 8.23601 5.91435C8.80951 5.7919 9.40377 5.84239 9.94248 6.05963C10.4812 6.27688 10.9404 6.65105 11.2629 7.13579C11.5853 7.62054 11.7563 8.1943 11.7563 8.78192C11.7563 9.57549 11.44 10.3364 10.8806 10.9069C10.3212 11.4773 9.57652 11.8078 8.78298 11.8218" fill="#4C4A44"/>
                <path d="M13.8514 5.2515C14.5421 5.2515 15.1024 4.69121 15.1024 4.0005C15.1024 3.30979 14.5421 2.7495 13.8514 2.7495C13.1607 2.7495 12.6004 3.30979 12.6004 4.0005C12.6004 4.69121 13.1607 5.2515 13.8514 5.2515Z" fill="#4C4A44"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
