import BlogCard, { BlogCardPost } from '@/components/BlogCard'
import ZagMatrixSidebar from '@/components/ZagMatrixSidebar'
import { getAuthor } from '@/data/authors'
import { getAllPosts } from '@/lib/posts'
import { SUBSTACK_HOME_URL } from '@/lib/substack'
import { ArrowRight, Calendar, Tag } from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
  const allPosts = getAllPosts()
  const featuredPost = allPosts.find((post) => post.featured === true)

  const blogPosts: BlogCardPost[] = allPosts.map((post) => {
    const author = getAuthor(post.author)
    return {
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      category: post.category,
      featured: post.featured === true,
      author: author ? { name: author.name } : undefined,
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-light-bg to-white">
      <div className="bg-white border-b border-smoke">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <img
                  src="/sheridan-blog.jpg"
                  alt="Sheridan Richey"
                  className="rounded-full shadow-lg w-24 h-24 object-cover object-top border-4 border-white"
                />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center border-2 border-smoke">
                  <img src="/assets/Emblem/SVG/Asset 4.svg" alt="SR" className="w-4 h-4" />
                </div>
              </div>
            </div>
            <h1 className="font-manrope text-4xl md:text-5xl font-bold text-phantom mb-4">Earlier Stories</h1>
            <p className="font-manrope text-lg md:text-xl text-graphite/90">
              These came before the show started.{' '}
              <a
                href={SUBSTACK_HOME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-600 hover:text-primary-500"
              >
                New stories are on Substack.
              </a>
            </p>
          </div>
        </div>
      </div>

      {featuredPost && (
        <div className="bg-white border-b border-smoke">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-3 py-1 bg-primary-500/10 rounded-full mb-4">
                  <span className="text-primary-500 font-manrope text-sm font-medium">Featured Post</span>
                </div>
                <h2 className="font-manrope text-3xl md:text-4xl font-bold text-phantom mb-4">{featuredPost.title}</h2>
                <p className="font-manrope text-lg text-graphite mb-6">{featuredPost.description}</p>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-graphite">
                    <Calendar className="h-4 w-4" />
                    <span className="font-manrope text-sm">
                      {new Date(featuredPost.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary-500" />
                    <span className="font-manrope text-sm font-medium text-primary-500">{featuredPost.category}</span>
                  </div>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center font-manrope bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className="relative">
                <ZagMatrixSidebar />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h2 className="font-manrope text-3xl font-bold text-phantom mb-4">All Articles</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}