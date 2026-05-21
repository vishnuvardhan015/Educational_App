import { Link } from 'react-router-dom'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <span className="rounded-full bg-[#efe9ff] px-5 py-2 text-sm font-bold text-[#6b3bff]">404 page</span>
      <h1 className="mt-6 text-5xl font-extrabold tracking-[-0.05em] text-slate-950">This page wandered off.</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-500">
        The route you opened does not exist in this landing-page project. Use the homepage switcher to jump back.
      </p>
      <Button as={Link} to="/home-1" className="mt-8">
        Back to homepage
      </Button>
    </Container>
  )
}

export default NotFound
