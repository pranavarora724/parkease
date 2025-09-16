import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="bg-gradient-to-br from-paper to-gray-50 text-ink scroll-smooth">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800"></div>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 text-sm border border-white/20 shadow-soft mb-8 animate-fade-in">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-white/90 font-medium">Trusted by 10,000+ drivers</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-white mb-6 animate-fade-in">
              Park <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">smarter</span> with
              <br />
              <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">ParkEase</span>
            </h1>
            
            <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto leading-relaxed animate-fade-in">
              Find, book, and pay for parking in seconds. Real-time availability, seamless payments, and intelligent slot management - all in one beautiful platform.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link 
                to="/register" 
                className="px-8 py-4 rounded-xl bg-white text-primary-600 font-semibold shadow-medium hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-lg"
              >
                Start Parking Smart
              </Link>
              <Link 
                to="/login" 
                className="px-8 py-4 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-semibold text-lg backdrop-blur-sm"
              >
                Sign In
              </Link>
            </div>
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center animate-fade-in">
              <div className="text-white/90">
                <div className="text-3xl font-bold text-accent">24/7</div>
                <div className="text-sm">Available</div>
              </div>
              <div className="text-white/90">
                <div className="text-3xl font-bold text-accent">10k+</div>
                <div className="text-sm">Happy Drivers</div>
              </div>
              <div className="text-white/90">
                <div className="text-3xl font-bold text-accent">500+</div>
                <div className="text-sm">Parking Spots</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse-slow"></div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 rounded-full px-4 py-2 text-sm font-medium mb-6">
                <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                About ParkEase
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Smart parking for the <span className="text-primary-600">modern world</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                ParkEase revolutionizes urban parking with intelligent slot management, real-time availability tracking, and seamless digital payments. Our platform connects drivers with available spaces while providing administrators with powerful insights.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Real-time Availability</h3>
                    <p className="text-gray-600 text-sm">Live updates on parking slot availability across all locations</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Secure Payments</h3>
                    <p className="text-gray-600 text-sm">Digital payments with instant confirmations and receipts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Admin Dashboard</h3>
                    <p className="text-gray-600 text-sm">Comprehensive analytics and monitoring tools for administrators</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 shadow-medium">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">🚗</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">Slot A-123</div>
                      <div className="text-white/70 text-sm">Level 2 • Available</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">₹50/hour</div>
                  <div className="text-white/80 text-sm">Near Mall Entrance</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white">98%</div>
                    <div className="text-white/70 text-sm">Uptime</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white">2.5s</div>
                    <div className="text-white/70 text-sm">Avg Booking</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why choose ParkEase?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the future of parking with our comprehensive suite of smart features designed for modern urban mobility.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Real-time Availability', desc: 'Live view of open and occupied slots across all locations.', icon: '🕒', color: 'primary' },
              { title: 'Seamless Booking', desc: 'Reserve your perfect spot in just a few taps.', icon: '🎯', color: 'accent' },
              { title: 'Secure Payments', desc: 'Digital payments with instant receipts and confirmations.', icon: '💳', color: 'success' },
              { title: 'Admin Dashboard', desc: 'Comprehensive occupancy and revenue insights.', icon: '📊', color: 'warning' },
            ].map((feature, index) => (
              <div key={index} className="group p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-medium hover:-translate-y-1 transition-all duration-300 animate-fade-in">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-600">Get started in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Create Account', desc: 'Sign up as a driver with your vehicle details in seconds.' },
              { step: '2', title: 'Find & Book', desc: 'Browse available slots, select your preferred time and location.' },
              { step: '3', title: 'Pay & Park', desc: 'Complete secure payment and get instant confirmation with directions.' },
            ].map((item, index) => (
              <div key={index} className="relative p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-soft transition-all duration-300 animate-fade-in">
                <div className="absolute -top-4 -right-4 text-6xl text-gray-100 font-bold select-none">{item.step}</div>
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-xl font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to revolutionize your parking?</h2>
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            Join thousands of satisfied drivers who have made parking effortless with ParkEase. 
            Start your smart parking journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="px-8 py-4 rounded-xl bg-white text-primary-600 font-semibold shadow-medium hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-lg"
            >
              Get Started Free
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-4 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-semibold text-lg backdrop-blur-sm"
            >
              Sign In
            </Link>
          </div>
          <div className="mt-12 flex justify-center gap-8 text-white/60 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
      </section>
    </div>
  )
}


