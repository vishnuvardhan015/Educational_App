import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'

// Import assets
import floatImage1 from '../../../assets/Float_Image_1.jpeg'
import floatImage2 from '../../../assets/Float_Image_2.jpeg'
import floatImage3 from '../../../assets/Float_image_3.jpeg'
import floatImage4 from '../../../assets/Float_image_4.jpeg'
import mentor1 from '../../../assets/Mentor_1.jpeg'
import mentor2 from '../../../assets/Mentor_2.jpeg'
import mentor3 from '../../../assets/Mentor_3.jpeg'
import sun from '../../../assets/sun.png'

function Hero2() {
  const reviewAvatars = [mentor1, mentor2, mentor3]

  return (
    <section id="about" className="relative overflow-hidden pb-20 pt-24 sm:pt-32 lg:pt-36">
      <Container className="relative z-10 text-center">
        {/* Floating Avatars */}
        {/* Top Left */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[125px] top-[-10px] hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
          data-aos="zoom-in"
        >
          <img src={floatImage1} alt="Student" className="h-full w-full object-cover" data-live-breathe data-pointer-parallax data-parallax-strength="6" />
        </motion.div>

        {/* Top Right */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ right: '60px', top: '-10px' }}
          className="absolute hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <img src={floatImage3} alt="Student" className="h-full w-full object-cover" data-live-breathe data-pointer-parallax data-parallax-strength="6" />
        </motion.div>

        {/* Bottom Left */}
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[175px] top-[275px] hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <img src={floatImage2} alt="Student" className="h-full w-full object-cover" data-live-breathe data-pointer-parallax data-parallax-strength="5" />
        </motion.div>

        {/* Bottom Right */}
        <motion.div
          animate={{ x: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[165px] top-[285px] hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <img src={floatImage4} alt="Student" className="h-full w-full object-cover" data-live-breathe data-pointer-parallax data-parallax-strength="5" />
        </motion.div>

        {/* Decorative Sparkles */}
        <div className="absolute left-[12%] top-1/2 -translate-y-1/2" data-aos="zoom-in" data-aos-delay="250">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#FFD700" />
          </svg>
        </div>
        <img
          src={sun}
          alt=""
          aria-hidden="true"
          className="absolute bottom-8 right-8 h-12 w-12 object-contain"
          data-aos="zoom-in"
          data-aos-delay="350"
          data-float-soft
        />

        {/* Hero Content */}
        <div className="mx-auto max-w-[900px]">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl" data-aos="fade-up">
            Elevate Your Skills <br />
            with Expert-Led <span className="relative inline-block">
              Training
              <svg className="absolute -bottom-3 left-0 w-full" width="200" height="15" viewBox="0 0 200 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12C20 12 25 3 45 3C65 3 70 12 90 12C110 12 115 3 135 3C155 3 160 12 180 12C195 12 198 8 198 8" stroke="#FFD700" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6" data-aos="fade-up" data-aos-delay="150">
            <div className="flex -space-x-3">
              {reviewAvatars.map((src, index) => (
                <div
                  key={src}
                  className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-4 border-white shadow-sm"
                >
                  <img src={src} alt={`Mentor ${index + 1}`} className="h-full w-full object-cover" data-depth />
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 text-[#FFD700]">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} className="text-lg" />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-500">From 2.5K Reviews</p>
            </div>
          </div>

          <div className="mt-12" data-aos="fade-up" data-aos-delay="250">
            <Button href="#courses" className="px-12 py-5 text-lg shadow-[0_20px_50px_rgba(93,49,255,0.3)]">
              Explore courses
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero2
