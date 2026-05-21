import { useState } from 'react'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import Input from '../../../components/common/Input'

function RegisterCTA() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    setStatus('Form submitted successfully.')
    form.reset()
  }

  return (
    <section id="courses" className="pb-16 pt-4 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[42px] bg-gradient-to-r from-[#6d3cff] to-[#6031ff] px-6 py-10 text-white shadow-[0_35px_100px_rgba(89,45,255,0.38)] sm:px-10 lg:px-14 lg:py-14" data-aos="fade-up" data-tilt data-future-glow data-cinematic-reveal>
          <div className="absolute left-[-4%] top-[-14%] h-52 w-52 rounded-full border-[14px] border-white/6 opacity-35" data-parallax-soft data-pointer-parallax data-parallax-strength="4" />
          <div className="absolute bottom-[-22%] left-[36%] h-56 w-56 rounded-full border-[13px] border-white/6 opacity-35" data-parallax-soft data-pointer-parallax data-parallax-strength="5" />
          <div className="absolute right-[-3%] top-[-18%] h-48 w-48 rounded-full border-[12px] border-white/6 opacity-35" data-parallax-soft data-pointer-parallax data-parallax-strength="4" />
          <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[1fr_0.95fr]">
            <div className="max-w-[470px]" data-aos="fade-right" data-aos-delay="100">
              <h2 className="text-[2.3rem] font-extrabold leading-[1.12] tracking-[-0.05em] sm:text-[3.4rem]">
                Create your account at Sparkly now
              </h2>
              <p className="mt-5 text-white/75">
                Join Sparkly to access courses, expert guidance, and more!
              </p>
            </div>
            <form className="space-y-4" data-aos="fade-left" data-aos-delay="150" onSubmit={handleSubmit} noValidate={false}>
              <Input placeholder="Your Name" variant="purple" icon="user" name="name" required minLength={2} aria-label="Your Name" />
              <Input placeholder="Email address" variant="purple" icon="email" name="email" type="email" required aria-label="Email address" />
              <Button variant="secondary" type="submit">Submit form</Button>
              <p className="sr-only" aria-live="polite">{status}</p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default RegisterCTA
