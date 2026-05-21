import clsx from 'clsx'
import { FaApple, FaFacebookF, FaGooglePlay, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

export function cn(...inputs) {
  return clsx(inputs)
}

export const navigationItems = [
  { label: 'Home', href: '#top' },
  { label: 'About us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Mentors', href: '#mentors', color: 'text-[#6a39ff]' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact us', href: '#contact' },
]

export const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'About us', href: '#about' },
  { label: 'Contact us', href: '#contact' },
]

export const courseLinks = ['UI/UX Designing', 'Web Development', 'Data Visualization', 'Digital Marketing', 'AI/ML']

export const storeLinks = [
  { label: 'App store', icon: FaApple, href: 'https://www.apple.com/app-store/' },
  { label: 'Play store', icon: FaGooglePlay, href: 'https://play.google.com/store' },
]

export const socialLinks = [
  { label: 'X', icon: FaXTwitter, href: 'https://x.com/' },
  { label: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/' },
  { label: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/' },
]
