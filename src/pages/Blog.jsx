import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import PostCard from '../components/PostCard.jsx'
import Reveal from '../components/Reveal.jsx'
import ContactBanner from '../components/ContactBanner.jsx'
import { posts, categories } from '../data/posts.js'
import { setMeta } from '../lib/meta.js'

export default function Blog() {
  const [cat, setCat] = useState('All')
  useEffect(() => setMeta('Blog | softDestiny', 'Practical guides on websites for small businesses and on projects and internships for college students, from the softDestiny team in Kerala.'), [])
  const list = posts.filter((p) => cat === 'All' || p.category === cat)
  const [first, ...rest] = list

  return (
    <>
      <PageHeader eyebrow="Blog" title="Guides for businesses and students"
        text="Practical advice on websites for small businesses, and on projects and internships for college students." />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by topic">
            {categories.map((c) => (
              <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${cat === c ? 'bg-brand-600 text-white' : 'border border-slate-300 bg-white text-slate-700 hover:border-brand-600 hover:text-brand-700'}`}>{c}</button>
            ))}
          </div>
          {first && <Reveal key={cat + first.slug} className="mt-10"><PostCard post={first} featured /></Reveal>}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => <Reveal key={cat + p.slug} delay={i * 80} className="flex"><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  )
}
