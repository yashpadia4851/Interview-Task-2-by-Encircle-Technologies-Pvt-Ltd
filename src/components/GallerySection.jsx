import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { useState } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'

import safariTent from '../assets/safari-tent-interior.jpg'
import luxurySuite from '../assets/luxury-suite-interior.jpg'
import safariCar from '../assets/car.jpg'
import prevIcon from '../assets/Ellipse 20.png'
import nextIcon from '../assets/Group 986.png'

function GallerySection() {
  const [swiperInstance, setSwiperInstance] = useState(null)

  const slides = [
    {
      id: 1,
      image: safariTent,
      alt: 'Safari tent interior',
      label: 'LUXURY TENTED SUITES'
    },
    {
      id: 2,
      image: luxurySuite,
      alt: 'Safari lodge by the water',
      label: 'LUXURY TENTED SUITES'
    },
    {
      id: 3,
      image: safariCar,
      alt: 'Luxury suite interior',
      label: 'LUXURY TENTED SUITES'
    }
  ]

  const handlePrev = () => {
    if (swiperInstance) {
      swiperInstance.slidePrev()
    }
  }

  const handleNext = () => {
    if (swiperInstance) {
      swiperInstance.slideNext()
    }
  }

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <Swiper
          modules={[Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          speed={500}
          onSwiper={setSwiperInstance}
          className="gallery-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="gallery-slide">
                <div className="gallery-image-wrapper">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="gallery-image"
                  />
                  {/* Label - bottom left */}
                  <span className="gallery-label">{slide.label}</span>

                  {/* Navigation arrows - bottom right inside image */}
                  <div className="gallery-nav">
                    <img
                      src={prevIcon}
                      alt="Previous"
                      className="gallery-nav-icon"
                      onClick={handlePrev}
                    />
                    <img
                      src={nextIcon}
                      alt="Next"
                      className="gallery-nav-icon"
                      onClick={handleNext}
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default GallerySection
