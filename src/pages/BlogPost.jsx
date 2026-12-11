import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import NotFound from './NotFound.jsx'
import PostCover from '../components/PostCover.jsx'
import PostCard from '../components/PostCard.jsx'
import RichText from '../components/RichText.jsx'
import ContactBanner from '../components/ContactBanner.jsx'
import { posts, readingTime } from '../data/posts.js'
import { setMeta } from '../lib/meta.js'
import { site } from '../data/site.js'

function Block({ b }) {
  if (b.t === 'h2') return <h2 className="mt-12 text-4xl font-black leading-none sm:text-5xl">{b.x}</h2>
  if (b.t === 'h3') return <h3 className="mt-8 text-2xl font-black">{b.x}</h3>
  if (b.t === 'p') return <p className="mt-5 text-[17px] leading-8 text-slate-700"><RichText text={b.x} /></p>
  if (b.t === 'ul') return <ul className="mt-5 list-disc space-y-2.5 pl-6 text-[17px] leading-8 text-slate-700 marker:text-brand-600">{b.x.map((i) => <li key={i}><RichText text={i} /></li>)}</ul>
  if (b.t === 'ol') return <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-[17px] leading-8 text-slate-700 marker:font-mono marker:text-brand-600">{b.x.map((i) => <li key={i}><RichText text={i} /></li>)}</ol>
  if (b.t === 'callout') return <aside className="mt-10 rounded-lg border-l-4 border-brand-600 bg-tint p-6 text-[17px] leading-8 text-plum"><RichText text={b.x} /></aside>
  return null
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  useEffect(() => { if (post) setMeta(`${post.title} | softDestiny`, post.excerpt) }, [post])
  if (!post) return <NotFound />

  const related = posts.filter((p) => p.slug !== slug).sort((a, b) => (b.category === post.category) - (a.category === post.category)).slice(0, 3)
  const shareText = `${post.title} - ${window.location.href}`

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-plum py-14 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <Link to="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[.16em] text-lime hover:underline"><ArrowLeft size={14} /> All articles</Link>
            <p className="mt-6 font-mono text-xs uppercase tracking-[.16em] text-[#c9bbc4]">{post.category} · {readingTime(post)} min read · {site.name} team</p>
            <h1 className="mt-4 text-4xl font-black leading-[.95] !text-white sm:text-6xl">{post.title}</h1>
            <p className="mt-5 text-lg text-[#c9bbc4]">{post.excerpt}</p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 pb-6 pt-10 sm:px-6">
          <PostCover category={post.category} className="h-44 rounded-xl sm:h-56" />
          {post.content.map((b, i) => <Block key={i} b={b} />)}

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-plum/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-600">Found this useful? Share it with someone who needs it.</p>
            <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-plum transition hover:brightness-95 active:scale-[.985]"><MessageCircle size={16} /> Share on WhatsApp</a>
          </div>
        </div>
      </article>

      <section className="bg-paper pb-16 pt-6 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[.18em] text-brand-600">Keep reading</p>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <ContactBanner />
    </>
  )
}
