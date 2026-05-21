import { motion } from 'framer-motion'
import { HiOutlineChartBar, HiOutlineHeart, HiOutlineLightBulb, HiOutlineShare } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import SectionTitle from '../../../components/common/SectionTitle'

// Import assets
import joinTeamMentor from '../../../assets/join_team_mentor.png'
import mentorAvatars from '../../../assets/mentor_avatars.png'

function JoinTeam() {
  return (
    <section id="courses" className="pb-16 pt-4 sm:pb-24 lg:pb-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div data-aos="fade-right">
            <SectionTitle
              badge="Become a Mentor"
              title="Join Our Team — Inspire Learners Today!"
              description="Become a part of our passionate educator community and share your expertise with learners worldwide. As an instructor, you'll create engaging courses, guide students, and help shape their personal and professional success."
              align="left"
              className="max-w-[560px]"
            />
            <Button href="#contact" className="mt-9 px-10">
              Join our team
            </Button>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto w-full max-w-[560px]"
            data-aos="zoom-in"
          >
            {/* Background Container */}
            <div className="relative overflow-hidden rounded-[40px] bg-[#5d31ff] px-6 pt-10 shadow-[0_35px_100px_rgba(89,45,255,0.3)]" data-tilt>
              {/* Decorative Icons */}
              <div className="absolute left-6 top-8 text-2xl text-white/20" data-icon-motion><HiOutlineShare /></div>
              <div className="absolute right-12 top-10 text-2xl text-white/20" data-icon-motion><HiOutlineChartBar /></div>
              <div className="absolute left-10 top-1/3 text-2xl text-white/20" data-icon-motion><HiOutlineHeart /></div>
              <div className="absolute right-6 top-1/2 text-2xl text-white/20" data-icon-motion><HiOutlineLightBulb /></div>
              
              {/* Mentor Image */}
              <div className="relative mx-auto h-[320px] w-full max-w-[300px] sm:h-[420px] sm:max-w-[350px]">
                <img 
                  src={joinTeamMentor} 
                  alt="Lead Mentor" 
                  className="h-full w-full object-cover object-top filter contrast-125"
                  data-float-soft
                />
              </div>
            </div>

            {/* Floating Info Card */}
            <div className="absolute -bottom-4 right-0 max-w-[calc(100%-16px)] rounded-[20px] bg-white p-3 shadow-2xl sm:bottom-10 sm:right-[-4%] sm:max-w-none sm:px-5 sm:py-4" data-aos="fade-left" data-aos-delay="250">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 h-8 w-16 overflow-hidden rounded-full sm:h-10 sm:w-20">
                  <img src={mentorAvatars} alt="Mentors" className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-950 sm:text-sm">250+ Experienced Tutors</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default JoinTeam
