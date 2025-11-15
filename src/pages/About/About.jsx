import { 
  Users, 
  Target, 
  Award, 
  Heart,
  CheckCircle,
  Linkedin,
  Twitter,
  Mail,
  Globe,
  BookOpen,
  TrendingUp,
  Shield
} from 'lucide-react'

const About = () => {
  const stats = [
    { number: "50K+", label: "Active Students", icon: <Users className="h-8 w-8 text-primary-600" /> },
    { number: "200+", label: "Expert Instructors", icon: <Award className="h-8 w-8 text-primary-600" /> },
    { number: "1000+", label: "Courses Available", icon: <BookOpen className="h-8 w-8 text-primary-600" /> },
    { number: "95%", label: "Success Rate", icon: <TrendingUp className="h-8 w-8 text-primary-600" /> }
  ]

  const values = [
    {
      icon: <Target className="h-12 w-12 text-primary-600" />,
      title: "Excellence in Education",
      description: "We strive to provide the highest quality educational content and learning experiences for our students."
    },
    {
      icon: <Heart className="h-12 w-12 text-primary-600" />,
      title: "Student-Centered Approach",
      description: "Every decision we make is focused on creating the best possible learning outcomes for our students."
    },
    {
      icon: <Globe className="h-12 w-12 text-primary-600" />,
      title: "Global Accessibility",
      description: "Making quality education accessible to learners worldwide, regardless of their location or background."
    },
    {
      icon: <Shield className="h-12 w-12 text-primary-600" />,
      title: "Trust & Integrity",
      description: "Building lasting relationships through transparency, honesty, and commitment to our students' success."
    }
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      bio: "Former Stanford professor with 15+ years in educational technology.",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sarah@edulearn.com"
      }
    },
    {
      name: "Dr. Michael Chen",
      role: "Chief Academic Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "PhD in Computer Science, former Google engineer and MIT lecturer.",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "michael@edulearn.com"
      }
    },
    {
      name: "Emma Rodriguez",
      role: "Head of Content",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Award-winning instructional designer with expertise in online learning.",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "emma@edulearn.com"
      }
    },
    {
      name: "David Kim",
      role: "Head of Technology",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "Full-stack developer and former tech lead at major EdTech companies.",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "david@edulearn.com"
      }
    }
  ]

  const milestones = [
    { year: "2020", event: "EduLearn founded with a vision to democratize education" },
    { year: "2021", event: "Reached 10,000 students and launched mobile app" },
    { year: "2022", event: "Expanded to 50+ countries and 100+ courses" },
    { year: "2023", event: "Introduced AI-powered personalized learning paths" },
    { year: "2024", event: "Achieved 50K+ active students and 1000+ courses" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Empowering Learners
                <span className="block text-secondary-300">Worldwide</span>
              </h1>
              <p className="text-xl text-primary-100 leading-relaxed">
                At EduLearn, we believe that quality education should be accessible to everyone, 
                everywhere. Our mission is to transform lives through learning and help students 
                achieve their dreams.
              </p>
              <div className="flex flex-wrap gap-6">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {stat.icon}
                    <div>
                      <div className="text-2xl font-bold">{stat.number}</div>
                      <div className="text-primary-200 text-sm">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop" 
                alt="Team collaboration" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  To democratize access to quality education by providing world-class online 
                  learning experiences that empower individuals to achieve their personal and 
                  professional goals.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700">Accessible education for all</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700">Industry-relevant curriculum</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700">Personalized learning paths</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop" 
                alt="Students learning online" 
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape the learning experience we create for our students.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our passionate team of educators, technologists, and innovators work together 
              to create exceptional learning experiences.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex space-x-3">
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={member.social.twitter} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Mail className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a small startup to a global education platform, here's how we've grown over the years.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                      <div className="text-2xl font-bold text-primary-600 mb-2">
                        {milestone.year}
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white section-padding">
        <div className="container-max text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Join Our Learning Community
            </h2>
            <p className="text-xl text-primary-100">
              Be part of a global community of learners and start your journey towards 
              personal and professional growth today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Start Learning Today
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-6 rounded-lg transition-all duration-200">
                Become an Instructor
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
