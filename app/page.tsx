export default function Home() {
  const services = [
    { name: "Plumber", icon: "🔧", count: "50+ providers", desc: "Leakage, pipe fitting & more" },
    { name: "Electrician", icon: "⚡", count: "40+ providers", desc: "Wiring, repairs & installation" },
    { name: "AC Repair", icon: "❄️", count: "35+ providers", desc: "Service, gas refill & install" },
    { name: "Carpenter", icon: "🪚", count: "30+ providers", desc: "Furniture, doors & woodwork" },
    { name: "Painter", icon: "🎨", count: "25+ providers", desc: "Home, office & texture paint" },
    { name: "Doctor", icon: "🏥", count: "60+ providers", desc: "General physician & specialists" },
    { name: "Salon", icon: "✂️", count: "45+ providers", desc: "Haircut, grooming & beauty" },
    { name: "Computer Repair", icon: "💻", count: "20+ providers", desc: "Laptop, PC & printer repair" },
    { name: "RO / Water Purifier", icon: "💧", count: "15+ providers", desc: "Installation, service & AMC" },
    { name: "CCTV / IT", icon: "📷", count: "18+ providers", desc: "Security cameras & networking" },
    { name: "Inverter Service", icon: "🔋", count: "22+ providers", desc: "Battery, UPS & solar repair" },
    { name: "Vehicle Repair", icon: "🚗", count: "38+ providers", desc: "2W, 4W & tractor service" },
  ];

  const steps = [
    { step: "01", title: "Choose a Service", desc: "Browse 25+ categories and select exactly what you need — from home repairs to personal care", icon: "🔍" },
    { step: "02", title: "View Providers", desc: "See verified local providers with ratings, reviews, pricing and experience details", icon: "👤" },
    { step: "03", title: "Book Instantly", desc: "Call directly, WhatsApp or book online — flexible options as per your convenience", icon: "📅" },
    { step: "04", title: "Job Done!", desc: "Certified professional at your doorstep within 10 minutes — 100% satisfaction guaranteed", icon: "✅" },
  ];

  const stats = [
    { number: "500+", label: "Verified Providers", icon: "👷" },
    { number: "25+", label: "Service Categories", icon: "🛠️" },
    { number: "10K+", label: "Happy Customers", icon: "😊" },
    { number: "4.8★", label: "Average Rating", icon: "⭐" },
  ];

  const testimonials = [
    { name: "Ramesh Kumar", location: "Ballia", service: "Plumber", text: "Excellent experience! The plumber arrived within 15 minutes, fixed the leakage professionally. Pricing was very transparent — no hidden charges at all.", rating: 5 },
    { name: "Priya Singh", location: "Rasra", service: "AC Repair", text: "Used ServiceDail for AC service before summer — the technician was skilled, polite and affordable. Will definitely use again for other services!", rating: 5 },
    { name: "Ajay Verma", location: "Bansdih", service: "Electrician", text: "Switched from JustDial to ServiceDail and never looked back. Local providers are much more reliable and response time is incredible.", rating: 5 },
  ];

  const features = [
    { icon: "✅", title: "Verified Providers", desc: "Every service provider is background-checked and verified before listing" },
    { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges — know the cost upfront before booking any service" },
    { icon: "⚡", title: "10-Min Response", desc: "Get connected to a nearby provider within 10 minutes of your request" },
    { icon: "🛡️", title: "Service Guarantee", desc: "Not satisfied? We will send another provider at absolutely no extra cost" },
    { icon: "📍", title: "Hyperlocal Focus", desc: "Built exclusively for Ballia — we know your locality better than anyone" },
    { icon: "📞", title: "24/7 Support", desc: "Our support team is available round the clock for any assistance" },
  ];

  return (
    <main className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* TOP BAR */}
      <div style={{ backgroundColor: '#ea580c' }} className="text-white text-xs py-2 px-8 flex justify-between items-center">
        <span className="flex items-center gap-2">
          <span>📍</span>
          <span>Serving Ballia, Uttar Pradesh — India's Trusted Hyperlocal Service Platform</span>
        </span>
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:underline opacity-90">Become a Provider</a>
          <span className="opacity-50">|</span>
          <a href="#" className="hover:underline opacity-90">Login</a>
          <span className="opacity-50">|</span>
          <a href="#" className="hover:underline opacity-90">Register</a>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white px-8 py-4 flex justify-between items-center sticky top-0 z-50" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderBottom: '1px solid #f3f4f6' }}>
        <div className="flex items-center gap-3">
          <div style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)', borderRadius: '10px' }} className="w-10 h-10 flex items-center justify-center text-white font-black text-lg shadow-sm">S</div>
          <div>
            <div style={{ color: '#dc2626' }} className="text-xl font-black tracking-tight leading-none">SERVICEDAIL<span style={{ color: '#f97316' }}>.COM</span></div>
            <div className="text-xs text-gray-400 mt-0.5">Choose Our Service Partners</div>
          </div>
        </div>
        <div className="hidden md:flex gap-7 text-sm font-medium text-gray-500">
          {["Home", "Services", "Providers", "How It Works", "About", "Contact"].map(item => (
            <a key={item} href="#" className="hover:text-orange-500 transition-colors duration-200">{item}</a>
          ))}
        </div>
        <div className="flex gap-3 items-center">
          <button style={{ border: '1.5px solid #f97316', color: '#f97316' }} className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-50 transition">Login</button>
          <button style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} className="px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-sm hover:shadow-md transition">List Your Business</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(160deg, #fffbf5 0%, #fff7ed 40%, #ffedd5 100%)' }} className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div style={{ background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', border: '1px solid #fed7aa', color: '#c2410c' }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-8">
              <span>🏆</span>
              <span>Ballia's #1 Trusted Local Service Platform</span>
            </div>
            <h1 style={{ color: '#111827', lineHeight: '1.15' }} className="text-5xl font-black mb-6">
              Find Trusted Local Services<br />
              <span style={{ color: '#f97316' }}>Anywhere in Ballia</span>
            </h1>
            <p className="text-gray-500 text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
              Connect with 500+ verified professionals for home repairs, personal care, healthcare and more — fast, affordable and reliable.
            </p>

            {/* SEARCH */}
            <div className="bg-white rounded-2xl p-2.5 flex gap-2 max-w-3xl mx-auto flex-wrap md:flex-nowrap" style={{ boxShadow: '0 8px 40px rgba(249,115,22,0.15)', border: '1px solid #fed7aa' }}>
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl" style={{ backgroundColor: '#fafafa' }}>
                <span className="text-lg">🔍</span>
                <input type="text" placeholder="What service do you need?" className="flex-1 outline-none text-gray-700 text-sm bg-transparent" />
              </div>
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl" style={{ backgroundColor: '#fafafa' }}>
                <span className="text-lg">📍</span>
                <input type="text" placeholder="Your area or pincode" className="flex-1 outline-none text-gray-700 text-sm bg-transparent" />
              </div>
              <button style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} className="px-8 py-3 rounded-xl text-white font-bold text-sm shadow-sm hover:shadow-md transition whitespace-nowrap">
                Search Now
              </button>
            </div>

            {/* POPULAR */}
            <div className="flex flex-wrap justify-center gap-2 mt-6 items-center">
              <span className="text-gray-400 text-xs mr-1">Popular:</span>
              {["Plumber", "Electrician", "AC Repair", "Doctor", "Salon", "Carpenter", "Painter"].map(tag => (
                <span key={tag} style={{ backgroundColor: '#fff7ed', color: '#c2410c', border: '1px solid #fed7aa' }} className="px-3 py-1 rounded-full text-xs font-medium cursor-pointer hover:bg-orange-100 transition">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 px-8 bg-white" style={{ borderBottom: '1px solid #f3f4f6' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(stat => (
            <div key={stat.label} className="text-center py-6 px-4 rounded-2xl" style={{ backgroundColor: '#fffbf5', border: '1px solid #ffedd5' }}>
              <div className="text-2xl mb-2">{stat.icon}</div>
              <p style={{ color: '#f97316' }} className="text-3xl font-black mb-1">{stat.number}</p>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-8" style={{ backgroundColor: '#fafafa' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span style={{ color: '#f97316', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }} className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">All Services</span>
            <h2 className="text-4xl font-black text-gray-800 mt-4 mb-3">What We Offer</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Certified professionals across 25+ categories, all background-verified and rated by real customers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {services.map(service => (
              <div key={service.name} className="bg-white rounded-2xl p-5 cursor-pointer group transition-all duration-300 hover:-translate-y-1" style={{ border: '1px solid #f3f4f6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                <div style={{ backgroundColor: '#fff7ed' }} className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <p className="font-bold text-gray-800 text-sm mb-1">{service.name}</p>
                <p className="text-gray-400 text-xs mb-2 leading-relaxed">{service.desc}</p>
                <p style={{ color: '#f97316' }} className="text-xs font-bold">{service.count}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button style={{ border: '2px solid #f97316', color: '#f97316' }} className="px-8 py-3 rounded-xl font-bold hover:bg-orange-50 transition text-sm">
              View All 25+ Services →
            </button>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span style={{ color: '#f97316', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }} className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Why ServiceDail</span>
            <h2 className="text-4xl font-black text-gray-800 mt-4 mb-3">The ServiceDail Advantage</h2>
            <p className="text-gray-400 text-lg">We are not just a directory — we are your trusted service partner</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="p-6 rounded-2xl group hover:shadow-md transition-all duration-300" style={{ border: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }} className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-8" style={{ background: 'linear-gradient(160deg, #fffbf5, #ffedd5)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span style={{ color: '#f97316', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }} className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Simple Process</span>
            <h2 className="text-4xl font-black text-gray-800 mt-4 mb-3">How It Works</h2>
            <p className="text-gray-500 text-lg">Get your service booked in under 2 minutes</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="relative">
                <div className="bg-white rounded-2xl p-6 text-center h-full" style={{ border: '1px solid #fed7aa', boxShadow: '0 2px 12px rgba(249,115,22,0.08)' }}>
                  <div style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 shadow-md">
                    <span>{s.icon}</span>
                  </div>
                  <div style={{ color: '#f97316' }} className="text-xs font-black mb-2 tracking-widest">STEP {s.step}</div>
                  <h3 className="font-bold text-gray-800 mb-3 text-sm">{s.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-8 -right-3 z-10 items-center justify-center w-6 h-6 rounded-full bg-white shadow text-xs" style={{ border: '1px solid #fed7aa', color: '#f97316' }}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span style={{ color: '#f97316', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }} className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Reviews</span>
            <h2 className="text-4xl font-black text-gray-800 mt-4 mb-3">What Customers Say</h2>
            <p className="text-gray-400 text-lg">Real reviews from real customers across Ballia</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="rounded-2xl p-6 relative" style={{ border: '1px solid #f3f4f6', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', backgroundColor: '#fafafa' }}>
                <div style={{ color: '#f97316' }} className="text-3xl font-black mb-4 leading-none opacity-30">"</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{t.text}</p>
                <div style={{ backgroundColor: '#f97316', color: 'white' }} className="inline-block text-xs px-2 py-1 rounded-md font-semibold mb-4">{t.service}</div>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid #f3f4f6' }}>
                  <div style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">📍 {t.location} • {"★★★★★"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #c2410c 0%, #f97316 50%, #fb923c 100%)' }} className="py-20 px-8 text-white relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-black mb-4">Ready to Grow Your Business?</h2>
          <p className="text-orange-100 text-lg mb-10 leading-relaxed">
            Join 500+ verified providers on ServiceDail. List your business for free and start receiving customer requests from day one.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white font-bold px-8 py-4 rounded-xl text-orange-600 hover:bg-orange-50 transition text-sm shadow-lg">
              🏢 List Your Business — Free
            </button>
            <a href="https://wa.me/919999999999" className="font-bold px-8 py-4 rounded-xl text-white transition text-sm shadow-lg" style={{ backgroundColor: '#25D366' }}>
              💬 Chat on WhatsApp
            </a>
            <a href="tel:+919999999999" className="border-2 border-white border-opacity-50 font-bold px-8 py-4 rounded-xl text-white hover:bg-white hover:bg-opacity-10 transition text-sm">
              📞 +91 99999 99999
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: '#111827' }} className="text-white py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }} className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg">S</div>
                <div>
                  <div style={{ color: '#fb923c' }} className="font-black text-lg leading-none">SERVICEDAIL.COM</div>
                  <div className="text-gray-500 text-xs mt-0.5">Choose Our Service Partners</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">Ballia's most trusted hyperlocal service platform connecting customers with verified professionals since 2024.</p>
              <div className="flex gap-2">
                {[{ label: 'FB', color: '#1877f2' }, { label: 'IG', color: '#e1306c' }, { label: 'WA', color: '#25d366' }, { label: 'YT', color: '#ff0000' }].map(s => (
                  <a key={s.label} href="#" style={{ backgroundColor: s.color }} className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold hover:opacity-90 transition">{s.label}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: '#fb923c' }} className="font-bold mb-5 text-sm uppercase tracking-wider">Services</h4>
              {["Plumber", "Electrician", "AC Repair", "Carpenter", "Doctor", "Salon"].map(s => (
                <a key={s} href="#" className="block text-gray-400 text-sm hover:text-orange-400 mb-2.5 transition">{s}</a>
              ))}
            </div>
            <div>
              <h4 style={{ color: '#fb923c' }} className="font-bold mb-5 text-sm uppercase tracking-wider">Company</h4>
              {["About Us", "How It Works", "List Business", "Pricing", "Blog", "Contact Us"].map(s => (
                <a key={s} href="#" className="block text-gray-400 text-sm hover:text-orange-400 mb-2.5 transition">{s}</a>
              ))}
            </div>
            <div>
              <h4 style={{ color: '#fb923c' }} className="font-bold mb-5 text-sm uppercase tracking-wider">Contact</h4>
              <div className="space-y-3">
                <p className="text-gray-400 text-sm flex gap-2"><span>📍</span><span>Ballia, Uttar Pradesh — 277001</span></p>
                <p className="text-gray-400 text-sm flex gap-2"><span>📞</span><span>+91 99999 99999</span></p>
                <p className="text-gray-400 text-sm flex gap-2"><span>✉️</span><span>hello@servicedail.com</span></p>
                <p className="text-gray-400 text-sm flex gap-2"><span>🕐</span><span>Mon–Sun: 8AM – 9PM</span></p>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #1f2937' }} className="pt-6 flex flex-wrap justify-between items-center gap-4 text-gray-500 text-xs">
            <span>© 2026 ServiceDail.com — All Rights Reserved</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-400 transition">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition">Terms of Service</a>
              <a href="#" className="hover:text-orange-400 transition">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}