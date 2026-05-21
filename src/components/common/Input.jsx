import { HiOutlineEnvelope, HiOutlineUser } from 'react-icons/hi2'
import { cn } from '../../utils/helpers'

const icons = {
  email: HiOutlineEnvelope,
  user: HiOutlineUser,
}

function Input({
  className,
  icon = 'email',
  variant = 'light',
  placeholder,
  type = 'text',
  ...props
}) {
  const Icon = icons[icon] || HiOutlineEnvelope
  const variants = {
    light:
      'border-[#e8defd] bg-white/90 text-slate-900 placeholder:text-slate-400 focus-within:border-[#835bff] focus-within:bg-white',
    purple:
      'border-white/18 bg-white/6 text-white placeholder:text-white/60 focus-within:border-white/35',
    footer:
      'border-white/18 bg-white/6 text-white placeholder:text-white/60 focus-within:border-white/35',
  }

  return (
    <label
      className={cn(
        'flex h-14 min-h-[56px] shrink-0 items-center gap-3 rounded-full border px-5 transition-all duration-300',
        variants[variant],
        className,
      )}
    >
      <Icon className={cn('shrink-0 text-lg', variant === 'light' ? 'text-[#8c6cfb]' : 'text-white/75')} />
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none"
        {...props}
      />
    </label>
  )
}

export default Input
