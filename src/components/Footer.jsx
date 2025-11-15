import { Link } from 'react-router-dom'
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-cyan-900 text-white relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 animate-gradient"></div>
      
      <div className="container-max section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">EduLearn</span>
            </Link>
            <p className="text-blue-100 text-sm">
              Empowering learners worldwide with quality online education. 
              Join thousands of students in their journey to success.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-all duration-300 transform hover:scale-125 hover:-translate-y-1" />
              <Twitter className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-all duration-300 transform hover:scale-125 hover:-translate-y-1" />
              <Instagram className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-all duration-300 transform hover:scale-125 hover:-translate-y-1" />
              <Linkedin className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-all duration-300 transform hover:scale-125 hover:-translate-y-1" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Home
              </Link>
              <Link to="/lessons" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Lessons
              </Link>
              <Link to="/about" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                About Us
              </Link>
              <Link to="/contact" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Contact
              </Link>
            </div>
          </div>

          {/* Courses */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Popular Courses</h3>
            <div className="space-y-2">
              <a href="#" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Web Development
              </a>
              <a href="#" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Data Science
              </a>
              <a href="#" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Digital Marketing
              </a>
              <a href="#" className="block text-blue-200 hover:text-white transition-all duration-300 text-sm transform hover:translate-x-1">
                Graphic Design
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group">
                <Mail className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                <span className="text-blue-200 group-hover:text-white text-sm transition-colors duration-300">info@edulearn.com</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                <span className="text-blue-200 group-hover:text-white text-sm transition-colors duration-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <MapPin className="h-4 w-4 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                <span className="text-blue-200 group-hover:text-white text-sm transition-colors duration-300">123 Education St, Learning City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-700/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm">
              © 2024 EduLearn. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-blue-200 hover:text-white text-sm transition-all duration-300 transform hover:scale-110">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-200 hover:text-white text-sm transition-all duration-300 transform hover:scale-110">
                Terms of Service
              </a>
              <a href="#" className="text-blue-200 hover:text-white text-sm transition-all duration-300 transform hover:scale-110">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
