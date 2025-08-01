import { Link } from 'react-router-dom'
import { Shield, Users, Award, Globe, TrendingUp, Heart, Target, Eye } from 'lucide-react'

const About = () => {
  const stats = [
    { number: '50K+', label: 'Happy Users', icon: Users, color: 'text-blue-600' },
    { number: '1M+', label: 'Transactions', icon: TrendingUp, color: 'text-green-600' },
    { number: '₹500Cr+', label: 'Loans Processed', icon: Award, color: 'text-purple-600' },
    { number: '99.9%', label: 'Uptime', icon: Shield, color: 'text-orange-600' }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'We prioritize the security of your financial data with bank-level encryption and fraud protection.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Heart,
      title: 'Customer Centric',
      description: 'Every feature we build is designed with our users\' needs and feedback at the center.',
      color: 'bg-red-50 text-red-600'
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'We continuously innovate to bring the latest fintech solutions to Nepal\'s digital economy.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Users,
      title: 'Transparency',
      description: 'We believe in clear communication, fair pricing, and honest business practices.',
      color: 'bg-purple-50 text-purple-600'
    }
  ]

  const team = [
    {
      name: 'Rajesh Sharma',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Former banking executive with 15+ years in Nepal\'s financial sector.'
    },
    {
      name: 'Priya Thapa',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'Tech leader with expertise in fintech and digital payment systems.'
    },
    {
      name: 'Amit Gurung',
      role: 'Head of Product',
      image: '👨‍🎯',
      bio: 'Product strategist focused on user experience and financial inclusion.'
    },
    {
      name: 'Sita Rai',
      role: 'Head of Operations',
      image: '👩‍💼',
      bio: 'Operations expert ensuring smooth and compliant financial services.'
    }
  ]

  const milestones = [
    {
      year: '2024',
      title: 'NepalPay Founded',
      description: 'Started with a vision to unify Nepal\'s digital payment ecosystem.'
    },
    {
      year: '2024',
      title: 'First Wallet Integration',
      description: 'Successfully integrated with eSewa and Khalti for seamless transfers.'
    },
    {
      year: '2024',
      title: 'Lending Platform Launch',
      description: 'Launched instant loan services with competitive rates.'
    },
    {
      year: '2025',
      title: 'Cross-Platform Payments',
      description: 'Enabled universal payments across all major Nepali payment services.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">NepalPay</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're on a mission to revolutionize digital finance in Nepal by creating 
              a unified platform that connects all payment services, making financial 
              transactions seamless, secure, and accessible for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/signup" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Join NepalPay Today
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-xl shadow-sm">
                <stat.icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                <div className={`text-3xl lg:text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg">
                  NepalPay was born from a simple observation: Nepal's digital payment 
                  landscape was fragmented, with users juggling multiple wallets and 
                  struggling to access quick, affordable financial services.
                </p>
                <p>
                  Our founders, with decades of combined experience in Nepal's banking 
                  and technology sectors, recognized the need for a unified platform 
                  that could bridge these gaps and democratize access to financial services.
                </p>
                <p>
                  Today, we're proud to serve thousands of users across Nepal, providing 
                  them with a single platform to manage all their digital financial needs 
                  – from wallet management to instant loans.
                </p>
                <p>
                  We're not just building a fintech company; we're contributing to Nepal's 
                  digital transformation and financial inclusion goals.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Eye className="text-blue-600 mr-3" size={24} />
                  <h3 className="font-semibold text-blue-900 text-lg">Our Vision</h3>
                </div>
                <p className="text-blue-800">
                  To become Nepal's leading digital finance ecosystem, empowering every 
                  Nepali with seamless access to financial services and contributing to 
                  the country's economic growth.
                </p>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Target className="text-green-600 mr-3" size={24} />
                  <h3 className="font-semibold text-green-900 text-lg">Our Mission</h3>
                </div>
                <p className="text-green-800">
                  Simplifying digital finance through innovation, security, and user-centric 
                  design while supporting Nepal's digital economy growth and financial inclusion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide every decision we make and every feature we build
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 ${value.color} rounded-xl flex items-center justify-center mb-6`}>
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate professionals dedicated to transforming Nepal's fintech landscape
            </p>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our mission to transform Nepal's fintech</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm z-10">
                      {milestone.year}
                    </div>
                    <div className="ml-8 bg-white p-6 rounded-xl shadow-sm flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Compliance */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-blue-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Regulatory Compliance</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We operate under strict regulatory guidelines to ensure your financial security
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">NRB Licensed</h3>
                <p className="text-gray-600 text-sm">
                  Licensed and regulated by Nepal Rastra Bank for payment services
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">KYC/AML Compliant</h3>
                <p className="text-gray-600 text-sm">
                  Full compliance with Know Your Customer and Anti-Money Laundering regulations
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Data Protection</h3>
                <p className="text-gray-600 text-sm">
                  Adherence to international data protection and privacy standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Join Our Mission?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Be part of Nepal's digital finance revolution. Start your journey with NepalPay today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/signup" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Create Account
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About