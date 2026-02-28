export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="fixed top-0 w-full bg-black z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#00953B] rounded-full flex items-center justify-center">
              <span className="text-white text-lg">💧</span>
            </div>
            <div className="text-xl font-medium">
              <span className="text-white">Those</span>
              <span className="text-white">Guys</span>
              <span className="text-emerald-500">Print</span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a
              href="#about"
              className="text-white hover:text-emerald-400 transition text-sm font-medium"
            >
              ABOUT US
            </a>
            <a
              href="#portfolio"
              className="text-white hover:text-emerald-400 transition text-sm font-medium"
            >
              PORTFOLIO
            </a>
            <a
              href="#resources"
              className="text-white hover:text-emerald-400 transition text-sm font-medium"
            >
              RESOURCES
            </a>
            <a
              href="#services"
              className="text-white hover:text-emerald-400 transition text-sm font-medium"
            >
              SERVICES
            </a>
            <a
              href="#eta"
              className="text-white hover:text-emerald-400 transition text-sm font-medium"
            >
              ETA
            </a>
          </nav>
          <button className="bg-[#00953B] text-white px-6 py-3 rounded-full hover:bg-emerald-600 transition text-sm font-semibold">
            Start Your Order
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative pt-32 pb-20 px-6 min-h-screen flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920')",
        }}
      >
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-4">
            <span className="text-white">Custom Apparel</span>
            <br />
            <span className="text-emerald-400">That Stands Out</span>
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto">
            High-quality, fully personalized apparel crafted for 100% client
            satisfaction
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <button className="bg-[#00953B] text-white px-10 py-4 rounded-full hover:bg-emerald-600 transition font-semibold text-base">
              Become A Partner
            </button>
            <button className="border-2 border-[#00953B] text-emerald-400 px-10 py-4 rounded-full hover:bg-[#00953B]/10 transition font-semibold text-base">
              View Products
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-8">
            <div className="flex -space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-gray-200">
                D4
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-gray-200">
                AS
              </div>
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-gray-200">
                S+
              </div>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-gray-200">
                ⚡
              </div>
              <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-gray-200">
                MO
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>
              <span className="text-white text-sm font-medium">
                Trusted by Distributors
              </span>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex gap-2 justify-center mt-12">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition text-3xl">
          ‹
        </button>
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition text-3xl">
          ›
        </button>
      </section>

      {/* What We Do */}
      <section id="services" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-3 text-gray-900">
            What We Do
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Custom apparel production designed to meet your client's needs
          </p>
          <div className="grid grid-cols-4 gap-6">
            {/* Row 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                LETTERMAN
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-green-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                BOMBER
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                BASKETBALL
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-blue-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                HOCKEY
              </div>
            </div>

            {/* Row 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                BASEBALL
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-yellow-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                FOOTBALL
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-gray-50 flex items-center justify-center p-6">
                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
              </div>
              <div className="bg-gray-700 text-white text-center py-3 font-semibold text-sm">
                SOCCER
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition group cursor-pointer relative">
              <div className="aspect-square bg-gray-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-white text-2xl font-bold mb-2">
                    SEE MORE
                  </div>
                  <div className="text-emerald-400 text-3xl">→</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Capabilities */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-12 text-gray-900">
            Services & Capabilities
          </h2>
          <div className="grid md:grid-cols-12 gap-6">
            {/* Left Sidebar - Services Menu */}
            <div className="md:col-span-4">
              <div className="bg-gray-800 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-white font-semibold text-lg">
                    Our Services
                  </h3>
                  <button className="text-gray-400 hover:text-white text-sm">
                    See all
                  </button>
                </div>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-3 bg-[#00953B] text-white px-4 py-2.5 rounded-lg hover:bg-emerald-600 transition text-sm">
                    <span className="text-lg">🖨️</span>
                    <span className="font-medium">
                      Dye Sublimation Printing
                    </span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">✂️</span>
                    <span className="font-medium">
                      Embroidery & Tackle Twill
                    </span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">👕</span>
                    <span className="font-medium">Cut & Sew Customization</span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">💧</span>
                    <span className="font-medium">Moisture-Wicking Fabric</span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">📏</span>
                    <span className="font-medium">Custom Sizing & Fit</span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">👥</span>
                    <span className="font-medium">Team Uniform Kits</span>
                  </button>
                  <button className="w-full flex items-center gap-3 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm">
                    <span className="text-lg">🏷️</span>
                    <span className="font-medium">
                      Private Label Production
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Content Area */}
            <div className="md:col-span-8">
              <h3 className="text-3xl font-bold mb-3 text-gray-900">
                Dye Sublimation Printing
              </h3>
              <p className="text-gray-600 mb-6">
                High-definition, all-over prints with vibrant color, PMS color
                matching, and long-lasting durability.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-gray-100 rounded-xl overflow-hidden">
                  <div className="aspect-[3/2] bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400">
                      Design materials image
                    </span>
                  </div>
                </div>
                <div className="col-span-1 flex flex-col gap-4">
                  <div className="bg-gray-100 rounded-xl overflow-hidden">
                    <div className="aspect-square bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">Printing</span>
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-xl overflow-hidden">
                    <div className="aspect-square bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">Close-up</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section id="why-us" className="py-20 px-6 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Why Work With Us
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Trusted by teams and businesses nationwide
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Quick Turnaround
              </h3>
              <p className="text-gray-600">
                Fast production times without compromising quality
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Premium Quality
              </h3>
              <p className="text-gray-600">
                High-quality materials and expert craftsmanship
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg mb-4"></div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Great Prices
              </h3>
              <p className="text-gray-600">
                Competitive pricing with no hidden fees
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section id="projects" className="py-20 px-6 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
            Recent Projects
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="bg-gray-200 h-48"></div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Project {i}
                  </h3>
                  <button className="text-emerald-600 font-semibold hover:text-emerald-700">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition font-semibold">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            YOUR PROJECT
            <br />
            OUR EXPERTISE
          </h2>
          <p className="text-xl mb-8 text-emerald-50">
            Ready to bring your custom apparel vision to life? Let's work
            together.
          </p>
          <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition font-semibold">
            Start Your Project
          </button>
        </div>
      </section>

      {/* Get Quote Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Get Your Custom Quote
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Fill out the form and we'll get back to you within 24 hours
          </p>
          <form className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Full Name"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600"
              />
              <input
                type="text"
                placeholder="Company/Team Name"
                className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600"
              />
            </div>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600">
              <option>Select Service Type</option>
              <option>Embroidery</option>
              <option>Screen Printing</option>
              <option>Heat Transfer</option>
            </select>
            <textarea
              placeholder="Project Details"
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-600"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-4 rounded-lg hover:bg-emerald-700 transition font-semibold text-lg"
            >
              Submit Request
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-emerald-400 mb-4">
              Those Guys Print
            </div>
            <p className="text-gray-400 text-sm">
              Custom apparel solutions for teams and businesses
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Embroidery</li>
              <li>Screen Printing</li>
              <li>Custom Design</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>About Us</li>
              <li>Contact</li>
              <li>Projects</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>info@thoseguysprint.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© 2026 Those Guys Print. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
