import { HiCheckCircle, HiUserGroup, HiVideoCamera } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import SectionTitle from '../../../components/common/SectionTitle'
import { home2Benefits } from '../home2Data'

// Import assets
import joinTeamLeft from '../../../assets/join_team_left.png'
import joinTeamRight from '../../../assets/join_team_right.png'

function JoinTeam() {
  return (
    <section id="blogs" className="pb-16 pt-12 sm:pb-24 lg:pb-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Images Side */}
          <div className="relative mx-auto w-full max-w-[600px]" data-aos="fade-right">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Left Image & Badge */}
              <div className="space-y-4 pt-12 sm:space-y-6 sm:pt-20">
                <div className="ml-auto w-fit rounded-[30px] border border-slate-100 bg-white p-4 shadow-[0_15px_35px_rgba(0,0,0,0.05)] sm:p-5" data-aos="fade-down" data-aos-delay="150" data-tilt data-future-glow>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4f0ff]" data-icon-motion>
                      <HiUserGroup className="text-2xl text-[#7b4eff]" />
                    </div>
                    <div>
                      <div className="text-lg font-extrabold text-slate-950">BEST</div>
                      <div className="text-sm font-medium text-slate-500">Mentors</div>
                    </div>
                  </div>
                </div>
                <div className="h-[280px] overflow-hidden rounded-bl-[90px] rounded-tr-[90px] sm:h-[380px] sm:rounded-bl-[120px] sm:rounded-tr-[120px]" data-aos="zoom-in" data-aos-delay="200" data-tilt>
                  <img
                    src={joinTeamLeft}
                    alt="Join our team"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right Image & Badge */}
              <div className="space-y-4 sm:space-y-6">
                <div className="h-[310px] overflow-hidden rounded-br-[90px] rounded-tl-[90px] sm:h-[420px] sm:rounded-br-[120px] sm:rounded-tl-[120px]" data-aos="zoom-in" data-aos-delay="250" data-tilt>
                  <img
                    src={joinTeamRight}
                    alt="Inspire learners"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="w-fit rounded-[30px] border border-slate-100 bg-white p-4 shadow-[0_15px_35px_rgba(0,0,0,0.05)] sm:p-5" data-aos="fade-up" data-aos-delay="300" data-tilt data-future-glow>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4f0ff]" data-icon-motion>
                      <HiVideoCamera className="text-2xl text-[#7b4eff]" />
                    </div>
                    <div>
                      <div className="text-lg font-extrabold text-slate-950">VIDEO</div>
                      <div className="text-sm font-medium text-slate-500">Lessons</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div data-aos="fade-left">
            <SectionTitle
              badge="Become a Mentor"
              title="Join Our Team - Inspire Learners Today!"
              description="Become a part of our passionate educator community and share your expertise with learners worldwide. As an instructor, you'll create engaging courses, guide students, and help shape their personal and professional success."
              align="left"
              className="max-w-[620px]"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {home2Benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3.5" data-aos="fade-up" data-depth>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f4f0ff]">
                    <HiCheckCircle className="text-lg text-[#7b4eff]" />
                  </div>
                  <span className="text-[1.05rem] font-semibold text-slate-600">{benefit}</span>
                </div>
              ))}
            </div>
            <Button href="#contact" className="mt-12 px-12 py-5 text-lg">
              Join our team
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default JoinTeam
