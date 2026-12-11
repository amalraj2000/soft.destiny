import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PostCover from './PostCover.jsx'
import { readingTime } from '../data/posts.js'

export default function PostCard({ post, featured = false }) {
  return (
    <Link to={`/blog/${post.slug}`} className={`group flex h-full overflow-hidden rounded-xl border border-plum/10 bg-white shadow-[0_20px_40px_#2b142614] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_#2b142630] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${featured ? 'flex-col lg:flex-row' : 'flex-col'}`}>
      <PostCover category={post.category} className={featured ? 'h-56 lg:h-auto lg:w-1/2' : 'h-44'} />
      <div className={`relative flex flex-1 flex-col p-6 ${featured ? 'lg:p-10' : ''}`}>
        <ArrowUpRight size={20} className="absolute right-5 top-5 text-brand-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        <p className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-brand-600">{post.category} · {readingTime(post)} min read</p>
        <h3 className={`mt-3 pr-6 font-black leading-[.98] ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>{post.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
        <span className="mt-5 text-sm font-semibold text-brand-600">Read article</span>
      </div>
    </Link>
  )
}
