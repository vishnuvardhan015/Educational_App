import { HiMiniPlay, HiStar } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'
import SectionTitle from '../../../components/common/SectionTitle'
import { home2Mentors } from '../home2Data'

// Import mentor images
import mentorColin from '../../../assets/mentor_colin_new.png'
import mentorAdolf from '../../../assets/mentor_adolf_new.png'
import mentorSophie from '../../../assets/mentor_sophie_new.png'
import mentorJohn from '../../../assets/mentor_john_new.png'

const mentorImages = {
  'Colin Munro': mentorColin,
  'Adolf Stalin': mentorAdolf,
  'Sophie Johnson': mentorSophie,
  'John Braun': mentorJohn,
}

function MentorItem({ mentor, index }) {
  return (
    <article className="rounded-[30px] bg-white p-6 card-glow transition duration-300 hover:-translate-y-2" data-aos="fade-up" data-aos-delay={index * 100} data-tilt data-future-glow data-cinematic-reveal>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Mentor Image with Gradient Circle */}
        <div className={`relative h-[110px] w-[110px] flex-shrink-0 overflow-hidden rounded-full bg-gradient-to-br ${mentor.color}`} data-depth>
          <img 
            src={mentorImages[mentor.name]} 
            alt={mentor.name} 
            className="h-full w-full object-cover"
            data-live-breathe
          />
        </div>
        
        <div className="flex-1">
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">{mentor.name}</h3>
          <p className="mt-1 text-[1.1rem] font-medium text-slate-500">{mentor.role}</p>
          
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-bold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <HiStar className="text-xl text-[#ffca3a]" />
              {mentor.rating}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HiMiniPlay className="text-xl text-slate-400" />
              {mentor.courses}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

function MentorsGrid() {
  return (
    <section id="mentors" className="pb-16 pt-4 sm:pb-24 lg:pb-28">
      <Container>
        <SectionTitle
          badge="Our Team"
          title="Learn from Industry Experts"
          description="Gain insights from industry experts and master real-world skills for career growth and professional development."
          className="max-w-[780px]"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {home2Mentors.map((mentor, index) => (
            <MentorItem key={mentor.name} mentor={mentor} index={index} />
          ))}
        </div>
        <div className="mt-14 text-center" data-aos="fade-up">
          <Button href="#contact" className="px-10 py-4 text-lg">
            See all
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default MentorsGrid
