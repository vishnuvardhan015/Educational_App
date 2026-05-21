import { useState } from 'react'
import Container from '../common/Container'
import Button from '../common/Button'
import Input from '../common/Input'
import { courseLinks, footerLinks, socialLinks, storeLinks } from '../../utils/helpers'
import { HiOutlineChevronRight } from 'react-icons/hi2'

import logoIconWhite from '../../assets/logo_icon_white.png'

function Footer() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    setStatus('Subscription successful.')
    form.reset()
  }

  return (
    <footer id="contact" className="pb-8 pt-10 sm:pb-12 sm:pt-16">
      <Container>
        <div className="overflow-hidden rounded-[42px] bg-[#5d31ff] px-6 py-10 text-white shadow-[0_30px_100px_rgba(85,43,255,0.35)] sm:px-10 lg:px-14 lg:py-16" data-aos="fade-up" data-future-glow data-cinematic-reveal>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
            {/* Logo and Newsletter */}
            <div data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden">
                  <img src={logoIconWhite} alt="Sparkly" className="h-full w-full object-contain" />
                </div>
                <span className="text-[1.8rem] font-extrabold tracking-[-0.04em]">Sparkly</span>
              </div>
              <form className="mt-10 max-w-[320px] space-y-4" onSubmit={handleSubmit} noValidate={false}>
                <Input 
                  placeholder="Email address" 
                  variant="purple" 
                  className="w-full border-white/30 bg-white/10 h-14 min-h-[56px]" 
                  name="email"
                  type="email"
                  required
                  aria-label="Email address"
                />
                <Button 
                  variant="secondary" 
                  className="!h-14 w-full text-[#5d31ff] sm:w-auto px-10"
                  fullWidth
                  wrapperClassName="sm:w-auto sm:inline-flex !h-14"
                  type="submit"
                >
                  Submit
                </Button>
                <p className="sr-only" aria-live="polite">{status}</p>
              </form>
            </div>

            {/* Company Links */}
            <div data-aos="fade-up" data-aos-delay="180">
              <h3 className="text-[1.6rem] font-extrabold tracking-tight">Company</h3>
              <div className="mt-8 space-y-5">
                {footerLinks.map((item) => (
                  <a 
                    key={item.label} 
                    href={item.href} 
                    className="block text-lg text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Course Links */}
            <div data-aos="fade-up" data-aos-delay="260">
              <h3 className="text-[1.6rem] font-extrabold tracking-tight">Courses</h3>
              <div className="mt-8 space-y-5">
                {courseLinks.map((item) => (
                  <a 
                    key={item} 
                    href="#courses" 
                    className="block text-lg text-white/70 transition hover:text-white"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* App Store Links */}
            <div data-aos="fade-up" data-aos-delay="340">
              <h3 className="text-[1.6rem] font-extrabold tracking-tight">Download our app</h3>
              <div className="mt-8 space-y-4">
                {storeLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-[22px] bg-white/10 px-6 py-4 text-base font-bold transition hover:bg-white/20"
                    data-depth
                  >
                    <item.icon className="text-2xl" />
                    <span className="flex-1">{item.label}</span>
                    <HiOutlineChevronRight className="text-xl opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 flex flex-col gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg text-white/80">© Sparkly Inc. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xl transition hover:-translate-y-1 hover:bg-white/15"
                  data-icon-motion
                >
                  <item.icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
