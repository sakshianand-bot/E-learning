import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center section-padding">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Illustration */}
          <div className="mb-8">
            <div className="text-9xl font-bold text-primary-200 mb-4">404</div>
            <div className="w-32 h-1 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          {/* Error Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. 
            Don't worry, let's get you back on track!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              to="/" 
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Home className="h-5 w-5" />
              <span>Go Home</span>
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Search Suggestion */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Search className="h-5 w-5 text-gray-400" />
              <span className="text-gray-600">Try searching for what you need</span>
            </div>
            <div className="max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search courses, topics, or instructors..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Popular Pages
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link 
                to="/lessons" 
                className="text-primary-600 hover:text-primary-700 font-medium p-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                Browse Courses
              </Link>
              <Link 
                to="/about" 
                className="text-primary-600 hover:text-primary-700 font-medium p-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                About Us
              </Link>
              <Link 
                to="/contact" 
                className="text-primary-600 hover:text-primary-700 font-medium p-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                Contact Support
              </Link>
              <Link 
                to="/" 
                className="text-primary-600 hover:text-primary-700 font-medium p-3 rounded-lg hover:bg-primary-50 transition-colors"
              >
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
