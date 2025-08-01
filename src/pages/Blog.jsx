import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Calendar, 
  User, 
  ArrowRight, 
  Tag,
  TrendingUp,
  Shield,
  Smartphone,
  CreditCard,
  Globe,
  BookOpen
} from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Posts', count: 24 },
    { id: 'security', name: 'Security', count: 8 },
    { id: 'finance', name: 'Finance', count: 6 },
    { id: 'technology', name: 'Technology', count: 5 },
    { id: 'tips', name: 'Tips & Guides', count: 5 }
  ]

  const featuredPost = {
    id: 1,
    title: 'The Future of Digital Payments in Nepal: Trends to Watch in 2025',
    excerpt: 'Explore the emerging trends that will shape Nepal\'s digital payment landscape, from blockchain integration to AI-powered fraud detection.',
    content: 'As Nepal continues its digital transformation journey, the fintech sector is experiencing unprecedented growth...',
    author: 'Rajesh Sharma',
    date: '2025-01-28',
    category: 'Technology',
    readTime: '8 min read',
    image: '🚀',
    featured: true,
    tags: ['Digital Payments', 'Nepal', 'Fintech', 'Blockchain', 'AI']
  }

  const blogPosts = [
    {
      id: 2,
      title: 'Digital Wallet Security: Best Practices for Nepal',
      excerpt: 'Learn essential security tips to protect your digital wallets and financial data in Nepal\'s growing digital economy.',
      author: 'Priya Thapa',
      date: '2025-01-25',
      category: 'Security',
      readTime: '6 min read',
      image: '🔒',
      tags: ['Security', 'Digital Wallets', 'Privacy']
    },
    {
      id: 3,
      title: 'Understanding Credit Scores in Nepal',
      excerpt: 'A comprehensive guide to credit scores, how they work in Nepal, and strategies to improve your creditworthiness.',
      author: 'Amit Gurung',
      date: '2025-01-22',
      category: 'Finance',
      readTime: '10 min read',
      image: '📊',
      tags: ['Credit Score', 'Loans', 'Financial Health']
    },
    {
      id: 4,
      title: 'Cross-Platform Payments: Connecting Nepal\'s Digital Ecosystem',
      excerpt: 'How NepalPay is bridging the gap between different payment platforms to create a unified financial experience.',
      author: 'Sita Rai',
      date: '2025-01-20',
      category: 'Technology',
      readTime: '7 min read',
      image: '🌐',
      tags: ['Cross-Platform', 'Integration', 'User Experience']
    },
    {
      id: 5,
      title: 'Small Business Lending in Nepal: Opportunities and Challenges',
      excerpt: 'Exploring the landscape of small business financing in Nepal and how digital platforms are making loans more accessible.',
      author: 'Rajesh Sharma',
      date: '2025-01-18',
      category: 'Finance',
      readTime: '9 min read',
      image: '🏪',
      tags: ['Small Business', 'Lending', 'Economic Growth']
    },
    {
      id: 6,
      title: 'Mobile-First Banking: Nepal\'s Path to Financial Inclusion',
      excerpt: 'How mobile technology is driving financial inclusion in Nepal and reaching previously underserved populations.',
      author: 'Priya Thapa',
      date: '2025-01-15',
      category: 'Technology',
      readTime: '8 min read',
      image: '📱',
      tags: ['Mobile Banking', 'Financial Inclusion', 'Rural Banking']
    },
    {
      id: 7,
      title: '5 Tips for Managing Multiple Digital Wallets',
      excerpt: 'Practical advice for efficiently managing multiple digital wallets while maintaining security and tracking expenses.',
      author: 'Amit Gurung',
      date: '2025-01-12',
      category: 'Tips',
      readTime: '5 min read',
      image: '💡',
      tags: ['Tips', 'Wallet Management', 'Personal Finance']
    },
    {
      id: 8,
      title: 'Regulatory Landscape: Nepal\'s Fintech Compliance Guide',
      excerpt: 'Understanding the regulatory requirements for fintech companies operating in Nepal and compliance best practices.',
      author: 'Sita Rai',
      date: '2025-01-10',
      category: 'Finance',
      readTime: '12 min read',
      image: '⚖️',
      tags: ['Regulation', 'Compliance', 'NRB', 'Legal']
    },
    {
      id: 9,
      title: 'Fraud Prevention in Digital Transactions',
      excerpt: 'Learn about common fraud schemes targeting digital payment users and how to protect yourself from financial scams.',
      author: 'Priya Thapa',
      date: '2025-01-08',
      category: 'Security',
      readTime: '7 min read',
      image: '🛡️',
      tags: ['Fraud Prevention', 'Security', 'Scam Awareness']
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || post.category.toLowerCase() === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'security': return <Shield size={16} />
      case 'finance': return <CreditCard size={16} />
      case 'technology': return <Smartphone size={16} />
      case 'tips': return <BookOpen size={16} />
      default: return <Tag size={16} />
    }
  }

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case 'security': return 'bg-red-100 text-red-800'
      case 'finance': return 'bg-green-100 text-green-800'
      case 'technology': return 'bg-blue-100 text-blue-800'
      case 'tips': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              NepalPay <span className="text-blue-600">Blog</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Stay informed with the latest insights, tips, and trends in Nepal's 
              fintech landscape. Expert advice to help you make the most of digital finance.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-gray-400" size={20} />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                placeholder="Search articles, topics, or tags..."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {getCategoryIcon(category.name)}
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Article</h2>
            <p className="text-gray-600">Our latest and most popular content</p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl overflow-hidden shadow-xl">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="p-8 lg:p-12 text-white">
                  <div className="flex items-center space-x-4 mb-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 text-white`}>
                      {getCategoryIcon(featuredPost.category)}
                      <span className="ml-1">{featuredPost.category}</span>
                    </span>
                    <span className="text-blue-100 text-sm">Featured</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4">{featuredPost.title}</h3>
                  <p className="text-blue-100 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-blue-100 text-sm">
                      <div className="flex items-center space-x-1">
                        <User size={16} />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                      </div>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Read Full Article
                    <ArrowRight size={20} className="ml-2" />
                  </Link>
                </div>
                
                <div className="bg-white/10 flex items-center justify-center p-12">
                  <div className="text-8xl">{featuredPost.image}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
            <div className="text-gray-600">
              {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or category filter</p>
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="p-6">
                    <div className="text-4xl mb-4 text-center">{post.image}</div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                        {getCategoryIcon(post.category)}
                        <span className="ml-1">{post.category}</span>
                      </span>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-xs text-gray-500">+{post.tags.length - 3} more</span>
                      )}
                    </div>
                    
                    <Link 
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Read More
                      <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-center text-white">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Stay Updated with NepalPay Insights
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Get the latest fintech news, tips, and exclusive content delivered to your inbox weekly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-300 focus:outline-none"
                />
                <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
              
              <p className="text-blue-200 text-sm mt-4">
                No spam, unsubscribe at any time. Read our{' '}
                <Link to="/privacy" className="underline hover:text-white">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Topics</h2>
            <p className="text-gray-600">Explore articles by popular tags</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {['Digital Payments', 'Security', 'Nepal Fintech', 'Mobile Banking', 'Loans', 'Credit Score', 'Financial Inclusion', 'Blockchain', 'AI', 'Regulation', 'Tips', 'Small Business'].map((tag, index) => (
              <button
                key={index}
                onClick={() => setSearchTerm(tag)}
                className="bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-full border border-gray-200 hover:border-blue-200 transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog