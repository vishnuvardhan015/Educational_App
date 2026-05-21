import { HiOutlineClock, HiOutlineUserGroup } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import SectionTitle from '../../../components/common/SectionTitle'
import { home1Mentors } from '../home1Data'

// Import assets
import mentorSophie from '../../../assets/mentor_sophie.png'
import mentorColin from '../../../assets/mentor_colin.png'

const mentorImages = {
  'Sophie Johnson': mentorSophie,
  'Colin Munro': mentorColin,
}

function MentorCard({ mentor, index }) {
  return (
    <article className="group rounded-[34px] bg-white p-5 card-glow transition duration-300 hover:-translate-y-2" data-aos="fade-up" data-aos-delay={index * 120} data-tilt data-future-glow data-cinematic-reveal>
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        {/* Mentor Image */}
        <div className="h-[220px] w-full overflow-hidden rounded-[24px] bg-slate-50 md:w-[190px]" data-depth>
          <img 
            src={mentorImages[mentor.name]} 
            alt={mentor.name} 
            className="h-full w-full object-cover"
            data-live-breathe
          />
        </div>

        <div className="flex-1">
          <h3 className="text-[1.8rem] font-extrabold tracking-[-0.04em] text-[#6d41ff]">{mentor.name}</h3>
          <p className="mt-1 text-lg font-medium text-slate-500">{mentor.role}</p>
          
          <div className="mt-8 flex flex-wrap gap-8 sm:gap-12">
            <div>
              <div className="text-[1.8rem] font-extrabold tracking-[-0.04em] text-slate-950">{mentor.watchTime}</div>
              <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <HiOutlineClock className="text-base" />
                Watch time
              </p>
            </div>
            <div>
              <div className="text-[1.8rem] font-extrabold tracking-[-0.04em] text-slate-950">{mentor.followers}</div>
              <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <HiOutlineUserGroup className="text-base" />
                Followers
              </p>
            </div>
          </div>

          <a href="#contact" className="mt-8 inline-flex items-center gap-2 font-bold text-[#6d41ff] transition-all group-hover:gap-3">
            View profile <span>→</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function MentorsSection() {
  return (
    <section id="mentors" className="pb-16 pt-8 sm:pb-24 lg:pb-28">
      <Container>
        <SectionTitle
          badge="Our Team"
          title="Learn from Industry Experts"
          description="Gain insights from industry experts and master real-world skills for career growth and professional development."
          className="max-w-[780px]"
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {home1Mentors.map((mentor, index) => (
            <MentorCard key={mentor.name} mentor={mentor} index={index} />
          ))}
        </div>
        <div className="mt-12 text-center" data-aos="fade-up">
          <Button href="#contact" className="px-12">See all</Button>
        </div>
      </Container>
    </section>
  )
}

export default MentorsSection
