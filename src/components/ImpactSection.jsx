import secondImage from '../assets/child-cats-cradle.jpg'
import firstImage from '../assets/massage-scene.jpg'

function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="max-w-360 mx-auto px-6 xl:pl-12.5 xl:pr-12">
        <div className="flex flex-col-reverse xl:flex-row gap-8 xl:gap-27.5">
          {/* Left side - Images */}
          <div className="flex gap-4 xl:gap-5">
            {/* Image 1 - Tall image */}
            <img
              src={firstImage}
              alt="Child playing cat's cradle"
              className="impact-image-1"
            />
            {/* Image 2 - Shorter image */}
            <img
              src={secondImage}
              alt="Hand with tomatoes"
              className="impact-image-2 hidden xl:block"
            />
          </div>

          {/* Right side - Content */}
          <div className="flex flex-col justify-start pt-0 xl:pt-28.5">
            {/* Label */}
            <span className="impact-label mb-4">OUR IMPACT</span>

            {/* Heading */}
            <h2 className="impact-heading mb-4">
              Transforming Lives and Landscapes through Tourism
            </h2>

            {/* Horizontal Line */}
            <div className="impact-line"></div>

            {/* Description */}
            <p className="impact-description">
              Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui.
            </p>

            {/* Discover Link */}
            <a href="#impact" className="impact-link">
              <span>DISCOVER OUR IMPACT</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
