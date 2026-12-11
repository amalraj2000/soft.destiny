import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-plum text-white hover:bg-brand-600 dark:bg-lime dark:text-plum dark:hover:bg-[#e6ff73]',
  lime: 'bg-lime text-plum hover:bg-[#e6ff73]',
  secondary: 'border border-plum/20 bg-white text-plum hover:border-plum dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-white/60',
  light: 'bg-lime text-plum hover:bg-[#e6ff73]',
  outlineLight: 'border border-white/30 text-white hover:border-white/70 hover:bg-white/5',
}

export default function Button({ to, as, variant = 'primary', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm sm:py-2.5 font-semibold transition active:scale-[.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-plum ${styles[variant]} ${className}`
  if (as === 'a') return <a className={cls} {...props}>{children}</a>
  return to
    ? <Link to={to} className={cls} {...props}>{children}</Link>
    : <button className={cls} {...props}>{children}</button>
}
