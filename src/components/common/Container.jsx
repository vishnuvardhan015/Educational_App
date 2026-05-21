import { cn } from '../../utils/helpers'

function Container({ as: Component = 'div', className, children }) {
  return (
    <Component className={cn('mx-auto w-full max-w-[1250px] px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </Component>
  )
}

export default Container
