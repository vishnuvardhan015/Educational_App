import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

const baseClasses =
  'inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8258ff] focus-visible:ring-offset-2'

const variants = {
  primary:
    'bg-gradient-to-r from-[#7648ff] to-[#5d31ff] text-white shadow-[0_16px_34px_rgba(95,50,255,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(95,50,255,0.42)]',
  secondary:
    'bg-white text-slate-900 shadow-[0_10px_28px_rgba(20,16,44,0.1)] hover:-translate-y-0.5 hover:bg-[#faf7ff]',
  ghost: 'bg-transparent text-[#6a39ff] hover:bg-[#f2edff]',
}

function Button({ as, className, wrapperClassName, children, variant = 'primary', fullWidth, ...props }) {
  const Component = as || (props.href ? 'a' : 'button')

  return (
    <motion.div 
      whileHover={{ y: -2, scale: 1.01, rotateX: -1 }} 
      whileTap={{ scale: 0.98 }} 
      className={cn(fullWidth ? 'flex w-full' : 'inline-flex', wrapperClassName)}
      data-depth-button
    >
      <Component 
        className={cn(baseClasses, variants[variant], fullWidth && 'w-full', className)} 
        data-future-glow
        data-magnetic
        data-magnetic-strength="4"
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  )
}

export default Button
