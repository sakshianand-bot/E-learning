import { useState } from 'react'
import { 
  Search, 
  Filter, 
  Star, 
  Users, 
  Clock, 
  Play,
  BookOpen,
  Code,
  Palette,
  BarChart3,
  Camera,
  Music,
  Briefcase,
  Globe
} from 'lucide-react'

const Lessons = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  const categories = [
    { id: 'all', name: 'All Categories', icon: <Globe className="h-4 w-4" /> },
    { id: 'development', name: 'Development', icon: <Code className="h-4 w-4" /> },
    { id: 'design', name: 'Design', icon: <Palette className="h-4 w-4" /> },
    { id: 'business', name: 'Business', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'data', name: 'Data Science', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'photography', name: 'Photography', icon: <Camera className="h-4 w-4" /> },
    { id: 'music', name: 'Music', icon: <Music className="h-4 w-4" /> }
  ]

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ]

  const courses = [
    {
      id: 1,
      title: "Complete React Developer Course",
      instructor: "John Smith",
      category: "development",
      level: "intermediate",
      rating: 4.8,
      students: 15420,
      duration: "45 hours",
      price: 89.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      description: "Master React.js from basics to advanced concepts with real-world projects.",
      lessons: 156,
      bestseller: true
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass",
      instructor: "Sarah Wilson",
      category: "design",
      level: "beginner",
      rating: 4.9,
      students: 12800,
      duration: "32 hours",
      price: 79.99,
      originalPrice: 149.99,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      description: "Learn modern UI/UX design principles and create stunning user interfaces.",
      lessons: 98,
      bestseller: false
    },
    {
      id: 3,
      title: "Python for Data Science",
      instructor: "Dr. Michael Chen",
      category: "data",
      level: "intermediate",
      rating: 4.7,
      students: 9650,
      duration: "55 hours",
      price: 119.99,
      originalPrice: 249.99,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      description: "Complete guide to Python programming for data analysis and machine learning.",
      lessons: 187,
      bestseller: true
    },
    {
      id: 4,
      title: "Digital Marketing Strategy",
      instructor: "Emma Rodriguez",
      category: "business",
      level: "beginner",
      rating: 4.6,
      students: 18900,
      duration: "28 hours",
      price: 69.99,
      originalPrice: 129.99,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      description: "Master digital marketing strategies to grow your business online.",
      lessons: 89,
      bestseller: false
    },
    {
      id: 5,
      title: "Professional Photography",
      instructor: "David Kim",
      category: "photography",
      level: "intermediate",
      rating: 4.8,
      students: 7200,
      duration: "38 hours",
      price: 94.99,
      originalPrice: 179.99,
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=250&fit=crop",
      description: "Learn professional photography techniques and post-processing skills.",
      lessons: 124,
      bestseller: false
    },
    {
      id: 6,
      title: "Node.js Backend Development",
      instructor: "Alex Johnson",
      category: "development",
      level: "advanced",
      rating: 4.9,
      students: 11300,
      duration: "62 hours",
      price: 129.99,
      originalPrice: 299.99,
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop",
      description: "Build scalable backend applications with Node.js, Express, and MongoDB.",
      lessons: 203,
      bestseller: true
    }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel
    
    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="container-max py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Explore Our Courses
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover thousands of courses taught by expert instructors. 
              Learn new skills and advance your career today.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for courses, instructors, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container-max py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <Filter className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {category.icon}
                      <span className="text-sm">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Level</h4>
                <div className="space-y-2">
                  {levels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSelectedLevel(level.id)}
                      className={`w-full px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                        selectedLevel === level.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {level.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Course Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                Showing {filteredCourses.length} of {courses.length} courses
              </p>
              <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Highest Rated</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                  <div className="relative">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {course.bestseller && (
                      <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        Bestseller
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                      {course.duration}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
                        {categories.find(cat => cat.id === course.category)?.name}
                      </span>
                      <span className="text-xs text-gray-500 capitalize">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {course.description}
                    </p>

                    <p className="text-sm text-gray-500 mb-4">
                      by {course.instructor}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{course.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.lessons} lessons</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900">
                          ${course.price}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ${course.originalPrice}
                        </span>
                      </div>
                      <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2">
                        <Play className="h-4 w-4" />
                        <span>Enroll</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No courses found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Lessons
