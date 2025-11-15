import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Play, 
  Users, 
  Award, 
  BookOpen, 
  Clock, 
  Star,
  ArrowRight,
  CheckCircle,
  Globe,
  Zap,
  Shield
} from 'lucide-react'
import GradientParticles from '../../components/GradientParticles'
import TiltCard from '../../components/TiltCard'

const Home = () => {
  const [visibleSections, setVisibleSections] = useState({})
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRefs = useRef({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.id]: true
            }))
          }
        })
      },
      { threshold: 0.1 }
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const features = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Learn Anywhere",
      description: "Access courses from anywhere in the world with our mobile-friendly platform."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Interactive Learning",
      description: "Engage with interactive content, quizzes, and hands-on projects."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Certified Courses",
      description: "Get industry-recognized certificates upon course completion."
    }
  ]

  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      rating: 4.8,
      students: 12500,
      duration: "40 hours",
      price: "$99",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      instructor: "Dr. Michael Chen",
      rating: 4.9,
      students: 8900,
      duration: "60 hours",
      price: "$149",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Digital Marketing Mastery",
      instructor: "Emma Rodriguez",
      rating: 4.7,
      students: 15600,
      duration: "25 hours",
      price: "$79",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    }
  ]

  const stats = [
    { number: "50K+", label: "Students Enrolled" },
    { number: "200+", label: "Expert Instructors" },
    { number: "1000+", label: "Courses Available" },
    { number: "95%", label: "Success Rate" }
  ]

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  }

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  }

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  }

  // Enhanced gradient backgrounds with animated circles
  const GradientBackground = ({ children, className = "" }) => (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animated gradient circles */}
      <motion.div
        className="absolute -top-48 -left-48 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-48 -right-48 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-sky-400/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      {children}
    </div>
  )

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Particle Background */}
      <GradientParticles theme="light" />

      {/* Hero Section */}
      <motion.section 
        id="hero"
        ref={(el) => (sectionRefs.current.hero = el)}
        className="relative bg-gradient-to-br from-blue-600 via-cyan-600 to-sky-600 text-white section-padding overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <GradientBackground className="absolute inset-0">
          {/* Additional floating elements */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-32 h-32 bg-white/10 rounded-full blur-2xl"
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/3 w-24 h-24 bg-cyan-300/20 rounded-full blur-2xl"
            animate={{
              y: [0, 20, 0],
              x: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />
        </GradientBackground>
        
        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="space-y-8"
              variants={fadeInLeft}
              initial="initial"
              animate="animate"
            >
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Learn Without
                <motion.span 
                  className="block bg-gradient-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  Limits
                </motion.span>
              </motion.h1>
              <motion.p 
                className="text-xl text-blue-50 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Start, switch, or advance your career with more than 5,000 courses, 
                Professional Certificates, and degrees from world-class universities and companies.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link 
                    to="/lessons" 
                    className="bg-gradient-to-r from-white to-blue-100 text-blue-700 font-semibold py-3 px-6 rounded-xl shadow-2xl flex items-center justify-center space-x-2 group relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <motion.div
                      className="relative z-10 flex items-center space-x-2"
                      whileHover={{ x: 5 }}
                    >
                      <Play className="h-5 w-5" />
                      <span>Start Learning</span>
                    </motion.div>
                  </Link>
                </motion.div>
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white/80 text-white hover:bg-white/10 font-medium py-3 px-6 rounded-xl flex items-center justify-center space-x-2 backdrop-blur-sm glass-effect relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/10 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.div
                    className="relative z-10 flex items-center space-x-2"
                    whileHover={{ x: 5 }}
                  >
                    <BookOpen className="h-5 w-5" />
                    <span>Browse Courses</span>
                  </motion.div>
                </motion.button>
              </motion.div>
            </motion.div>
            <motion.div 
              className="relative"
              variants={fadeInRight}
              initial="initial"
              animate="animate"
            >
              <TiltCard>
                <div className="glass-effect rounded-3xl p-8 backdrop-blur-lg bg-white/10 border border-white/20">
                  <motion.img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop" 
                    alt="Students learning" 
                    className="rounded-2xl w-full h-64 object-cover shadow-2xl"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-4 rounded-2xl shadow-2xl"
                    animate={{
                      scale: [1, 1.05, 1],
                      boxShadow: [
                        '0 10px 40px rgba(59, 130, 246, 0.5)',
                        '0 15px 50px rgba(59, 130, 246, 0.7)',
                        '0 10px 40px rgba(59, 130, 246, 0.5)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span className="font-semibold">50K+ Students</span>
                    </div>
                  </motion.div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        id="stats"
        ref={(el) => (sectionRefs.current.stats = el)}
        className="bg-gradient-to-r from-blue-50 via-cyan-50 to-sky-50 py-16 relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
      >
        <GradientBackground className="absolute inset-0 opacity-50" />
        <div className="container-max relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        id="features"
        ref={(el) => (sectionRefs.current.features = el)}
        className="bg-gradient-to-b from-sky-50 via-blue-50 to-cyan-50 section-padding relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
      >
        <GradientBackground className="absolute inset-0 opacity-30" />
        <div className="container-max relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent mb-4"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                backgroundSize: '200% 200%',
              }}
            >
              Why Choose EduLearn?
            </motion.h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We provide the best learning experience with cutting-edge technology 
              and expert instructors to help you achieve your goals.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <TiltCard>
                  <div className="card text-center group relative overflow-hidden bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <motion.div
                      className="flex justify-center mb-4 relative z-10"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5, type: 'spring' }}
                    >
                      <motion.div
                        className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-full text-white shadow-lg"
                        whileHover={{
                          boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)',
                        }}
                        animate={{
                          boxShadow: [
                            '0 10px 30px rgba(59, 130, 246, 0.3)',
                            '0 15px 40px rgba(59, 130, 246, 0.5)',
                            '0 10px 30px rgba(59, 130, 246, 0.3)',
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                    </motion.div>
                    <motion.h3
                      className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3 relative z-10"
                      whileHover={{ scale: 1.05 }}
                    >
                      {feature.title}
                    </motion.h3>
                    <p className="text-gray-700 leading-relaxed relative z-10">
                      {feature.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Featured Courses */}
      <motion.section
        id="courses"
        ref={(el) => (sectionRefs.current.courses = el)}
        className="section-padding bg-gradient-to-b from-white to-blue-50 relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
      >
        <GradientBackground className="absolute inset-0 opacity-20" />
        <div className="container-max relative z-10">
          <motion.div
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <motion.h2
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent mb-4"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  backgroundSize: '200% 200%',
                }}
              >
                Featured Courses
              </motion.h2>
              <p className="text-xl text-gray-700">
                Discover our most popular and highly-rated courses
              </p>
            </div>
            <motion.div whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
              <Link
                to="/lessons"
                className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-semibold group"
              >
                <span>View All Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
              >
                <TiltCard>
                  <div className="card group relative overflow-hidden bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20">
                    <div className="relative overflow-hidden rounded-t-2xl mb-4">
                      <motion.img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-48 object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        animate={{
                          boxShadow: [
                            '0 4px 15px rgba(59, 130, 246, 0.4)',
                            '0 6px 20px rgba(59, 130, 246, 0.6)',
                            '0 4px 15px rgba(59, 130, 246, 0.4)',
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        {course.price}
                      </motion.div>
                    </div>

                    <div className="p-6 space-y-3">
                      <motion.h3
                        className="text-lg font-semibold text-gray-900"
                        whileHover={{
                          backgroundImage: 'linear-gradient(to right, #2563eb, #06b6d4)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {course.title}
                      </motion.h3>

                      <p className="text-gray-700 text-sm">by {course.instructor}</p>

                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          >
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-blue-500" />
                          <span>{course.students.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-cyan-500" />
                          <span>{course.duration}</span>
                        </div>
                      </div>

                      <motion.button
                        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 rounded-xl mt-4 relative overflow-hidden group"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="relative flex items-center justify-center space-x-2">
                          <span>Enroll Now</span>
                          <motion.div
                            whileHover={{ x: 5 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                          >
                            <ArrowRight className="h-4 w-4" />
                          </motion.div>
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="text-center mt-8 md:hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/lessons" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 px-6 rounded-xl inline-flex items-center space-x-2">
                <span>View All Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        id="cta"
        ref={(el) => (sectionRefs.current.cta = el)}
        className="relative bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 text-white section-padding overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
      >
        <GradientBackground className="absolute inset-0">
          {/* Additional animated elements */}
          <motion.div
            className="absolute top-10 left-10 w-16 h-16 bg-white/20 rounded-full blur-xl"
            animate={{
              y: [0, -20, 0],
              x: [0, 15, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-20 h-20 bg-cyan-300/30 rounded-full blur-xl"
            animate={{
              y: [0, 25, 0],
              x: [0, -20, 0],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 3,
            }}
          />
        </GradientBackground>

        <div className="container-max text-center relative z-10">
          <motion.div
            className="max-w-3xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-shadow-lg"
              animate={{
                textShadow: [
                  '0 4px 8px rgba(0, 0, 0, 0.2)',
                  '0 6px 12px rgba(0, 0, 0, 0.3)',
                  '0 4px 8px rgba(0, 0, 0, 0.2)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Ready to Start Your Learning Journey?
            </motion.h2>
            <p className="text-xl text-blue-50">
              Join thousands of students who have transformed their careers with our courses.
              Start learning today and unlock your potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/lessons"
                  className="bg-gradient-to-r from-white to-blue-100 text-blue-700 font-semibold py-3 px-6 rounded-xl shadow-2xl flex items-center justify-center space-x-2 group relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Get Started Now</span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="border-2 border-white/80 text-white hover:bg-white/10 font-medium py-3 px-6 rounded-xl backdrop-blur-sm glass-effect flex items-center justify-center space-x-2 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/10 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Contact Us</span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default Home