import { cn } from '../../utils/helpers'

function SectionTitle({ badge, title, description, align = 'center', className }) {
  const isCentered = align === 'center'

  return (
    <div className={cn(isCentered ? 'mx-auto text-center' : 'text-left', className)} data-aos="fade-up" data-cinematic-reveal>
      {badge && (
        <span className="inline-flex rounded-full bg-[#f3eeff] px-5 py-2 text-xs font-bold text-[#7547ff]">
          {badge}
        </span>
      )}
      <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-slate-950 sm:text-[2.6rem] lg:text-[3.25rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-slate-500 sm:text-lg">{description}</p>
      )}
    </div>
  )
}

export default SectionTitle
