import secondImage from '../assets/child-cats-cradle.jpg'
import firstImage from '../assets/massage-scene.jpg'
import massageImage from '../assets/safari-tent-interior.jpg'
import foodImage from '../assets/luxury-suite-interior.jpg'

function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="max-w-360 mx-auto px-6 xl:pl-12.5 xl:pr-12">
        {/* Our Impact Content */}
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

        <div className="flex flex-col xl:flex-row xl:justify-between gap-8 xl:gap-16">
          <div className="flex flex-col xl:pt-16 mt-36">
            <span className="wellness-label mb-4">WELLNESS RETREAT</span>

            <h2 className="wellness-heading mb-6">
              A Tailored Wellness Journey
            </h2>

            <div className="flex flex-col xl:flex-row gap-6 xl:gap-8">
              <div className="wellness-image-left-wrapper">
                <img
                  src={foodImage}
                  alt="Gourmet cuisine"
                  className="wellness-image-left"
                />
                <div className="wellness-image-overlay"></div>
              </div>

              {/* Right content - Line, Description, Link */}
              <div className="flex flex-col">
                {/* Horizontal Line */}
                <div className="wellness-line"></div>

                {/* Description */}
                <p className="wellness-description">
                  Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza conversation exquisite perfect nostrud nisi intricate Content. Qui.
                </p>

                {/* Discover Link */}
                <a href="#wellness" className="wellness-link">
                  <span>DISCOVER WELLNESS</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Large Image */}
          <div className="shrink-0">
            <img
              src={massageImage}
              alt="Wellness massage treatment"
              className="wellness-image-right"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
