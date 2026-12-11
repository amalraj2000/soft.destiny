import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import PostCard from './PostCard.jsx'
import Reveal from './Reveal.jsx'
import { posts } from '../data/posts.js'

export default function BlogTeaser() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="From the blog" title="Guides worth reading" text="Practical advice for business owners and college students." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 100} className="flex"><PostCard post={p} /></Reveal>)}
        </div>
        <p className="mt-10 text-center"><Link to="/blog" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">All articles <ArrowRight size={16} /></Link></p>
      </div>
    </section>
  )
}
