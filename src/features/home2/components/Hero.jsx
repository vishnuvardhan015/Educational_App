import { motion } from 'framer-motion'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import { home2FloatingFaces } from '../home2Data'

function Hero() {
  return (
    <section id="about" className="overflow-hidden pb-14 pt-8 sm:pb-20 lg:pb-24 lg:pt-10">
      <Container>
        <div className="relative rounded-[48px] bg-white px-4 pb-14 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-14">
          {home2FloatingFaces.map((face) => (
            <motion.div
              key={face.label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute hidden h-16 w-16 items-center justify-center rounded-full text-sm font-extrabold shadow-[0_16px_36px_rgba(24,20,48,0.12)] md:flex ${face.className}`}
            >
              {face.label}
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-[840px] text-center"
          >
            <h1 className="text-balance text-[3rem] font-extrabold leading-[1.04] tracking-[-0.06em] text-slate-950 sm:text-[4.2rem] lg:text-[5.5rem]">
              Elevate Your Skills with Expert-Led Training
            </h1>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="flex -space-x-3">
                {['EM', 'LI', 'SO'].map((item, index) => (
                  <span
                    key={item}
                    className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-extrabold text-white soft-ring ${
                      index === 0 ? 'bg-[#ffbf61]' : index === 1 ? 'bg-[#805dff]' : 'bg-[#ff7aa5]'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="text-left">
                <div className="text-xl tracking-[0.3em] text-[#ffca3a]">★★★★★</div>
                <p className="mt-1 text-sm font-medium text-slate-500">From 2.5K Reviews</p>
              </div>
            </div>
            <Button href="#courses" className="mt-9">
              Explore courses
            </Button>
          </motion.div>

          <div className="absolute left-[8%] top-[42%] hidden h-10 w-10 rotate-45 rounded-[14px] bg-[#ffd33d] md:block" />
          <div className="absolute right-[14%] top-[52%] hidden h-10 w-10 rounded-full bg-[#ffd33d] md:block" />
        </div>
      </Container>
    </section>
  )
}

export default Hero
