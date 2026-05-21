import { motion } from 'framer-motion'
import { HiMiniPlay } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'

// Import assets
import mentor1 from '../../../assets/Mentor_1.jpeg'
import mentor2 from '../../../assets/Mentor_2.jpeg'
import mentor3 from '../../../assets/Mentor_3.jpeg'
import heroStudents from '../../../assets/hero_students.png'

function ReviewStack() {
  const mentors = [mentor1, mentor2, mentor3]

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex -space-x-3">
        {mentors.map((src, index) => (
          <div
            key={src}
            className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-4 border-white shadow-sm"
          >
            <img src={src} alt={`Mentor ${index + 1}`} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div>
        <div className="text-xl tracking-[0.3em] text-[#ffcb45]">★★★★★</div>
        <p className="mt-1 text-sm font-medium text-slate-500 text-nowrap">2.5K Reviews</p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="about" className="overflow-hidden pb-14 pt-8 sm:pb-20 lg:pb-24 lg:pt-10">
      <Container>
        <div className="-mt-[40px] grid min-h-[620px] items-center gap-10 sm:-mt-[80px] sm:min-h-[680px] sm:gap-14 lg:-mt-[110px] lg:min-h-[720px] lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-[620px]"
          >
            <span className="inline-flex rounded-full bg-[#f1ebff] px-5 py-2 text-xs font-bold text-[#7648ff]" data-aos="fade-down">
              Our Mentors
            </span>
            <h1 className="mt-7 text-balance text-[3.5rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-slate-950 sm:text-[4.5rem] lg:text-[5.5rem]" data-aos="fade-up" data-aos-delay="100">
              Elevate your <span className="text-[#1a1a1a]">Skills</span> with our <span className="underline-yellow">Experts</span>
            </h1>
            <div className="mt-8" data-aos="fade-up" data-aos-delay="200">
              <ReviewStack />
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6" data-aos="fade-up" data-aos-delay="300">
              <Button href="#courses" className="px-8 py-4 text-lg">Explore courses</Button>
              <a href="#how-it-works" className="inline-flex items-center gap-4 text-base font-bold text-slate-800 group">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#12121e] text-2xl text-white shadow-[0_20px_40px_rgba(18,18,30,0.25)] transition-transform group-hover:scale-110">
                  <HiMiniPlay />
                </span>
                How it works
              </a>
            </div>
          </motion.div>

          <div className="relative flex min-h-[360px] w-full justify-center sm:min-h-[520px] lg:min-h-[640px] lg:justify-end" data-depth>
            {/* Background Decorative Element */}
            <div className="absolute inset-0 -z-10 translate-x-10 translate-y-10 rounded-[60px] bg-gradient-to-br from-[#faf6ff] to-[#fff4f8] opacity-50" data-aos="zoom-in" />
            
            {/* Main Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 flex h-[360px] w-full max-w-[760px] items-center justify-center overflow-visible sm:h-[520px] lg:h-[640px] lg:max-w-[820px]"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <img src={heroStudents} alt="Students" className="h-auto w-full max-w-none -translate-x-[15px] object-contain sm:w-[128%] lg:w-[138%]" />
            </motion.div>

            {/* Bottom Gradient Fade */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fcfbff] to-transparent z-20" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
