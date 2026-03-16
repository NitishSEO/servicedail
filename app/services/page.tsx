export default function ServicesPage() {
    const services = [
        {
            name: "Plumber",
            icon: "🔧",
            desc: "Fix leakages, pipe fitting, bathroom installation and all plumbing needs",
            features: ["Leakage Repair", "Pipe Fitting", "Bathroom Installation", "Water Tank Cleaning"],
            price: "Starting ₹199",
            time: "30 min response",
            providers: 50,
        },
        {
            name: "Electrician",
            icon: "⚡",
            desc: "Wiring, switchboard repair, fan installation and all electrical work",
            features: ["Wiring & Rewiring", "Switchboard Repair", "Fan Installation", "MCB & Fuse Fix"],
            price: "Starting ₹149",
            time: "30 min response",
            providers: 40,
        },
        {
            name: "AC Repair",
            icon: "❄️",
            desc: "AC service, gas refill, installation and all cooling solutions",
            features: ["AC Servicing", "Gas Refill", "New Installation", "PCB Repair"],
            price: "Starting ₹299",
            time: "45 min response",
            providers: 35,
        },
        {
            name: "Carpenter",
            icon: "🪚",
            desc: "Furniture repair, door fitting, woodwork and all carpentry needs",
            features: ["Furniture Repair", "Door & Window Fix", "Custom Woodwork", "Modular Furniture"],
            price: "Starting ₹249",
            time: "1 hr response",
            providers: 30,
        },
        {
            name: "Painter",
            icon: "🎨",
            desc: "Home painting, texture work, waterproofing and all painting services",
            features: ["Interior Painting", "Exterior Painting", "Texture Work", "Waterproofing"],
            price: "Starting ₹999",
            time: "Same day",
            providers: 25,
        },
        {
            name: "Doctor",
            icon: "🏥",
            desc: "General physician, specialist consultations and home visit doctors",
            features: ["General Physician", "Home Visits", "Specialist Referral", "Health Checkup"],
            price: "Starting ₹299",
            time: "1 hr response",
            providers: 60,
        },
        {
            name: "Salon",
            icon: "✂️",
            desc: "Haircut, grooming, beauty services and bridal makeup at home",
            features: ["Haircut & Style", "Facial & Cleanup", "Bridal Makeup", "Mehndi"],
            price: "Starting ₹199",
            time: "Same day",
            providers: 45,
        },
        {
            name: "Computer Repair",
            icon: "💻",
            desc: "Laptop, PC, printer repair and all IT support services",
            features: ["Laptop Repair", "Virus Removal", "Data Recovery", "Printer Service"],
            price: "Starting ₹199",
            time: "45 min response",
            providers: 20,
        },
        {
            name: "RO / Water Purifier",
            icon: "💧",
            desc: "RO installation, service, filter change and AMC packages",
            features: ["New Installation", "Filter Change", "Annual AMC", "Emergency Repair"],
            price: "Starting ₹199",
            time: "1 hr response",
            providers: 15,
        },
        {
            name: "CCTV / IT",
            icon: "📷",
            desc: "Security camera installation, networking and IT solutions",
            features: ["CCTV Installation", "WiFi Setup", "Network Cable", "DVR/NVR Setup"],
            price: "Starting ₹499",
            time: "Same day",
            providers: 18,
        },
        {
            name: "Inverter Service",
            icon: "🔋",
            desc: "Battery replacement, inverter repair and solar panel service",
            features: ["Battery Change", "Inverter Repair", "Solar Service", "UPS Setup"],
            price: "Starting ₹249",
            time: "1 hr response",
            providers: 22,
        },
        {
            name: "Vehicle Repair",
            icon: "🚗",
            desc: "Two wheeler, four wheeler and tractor repair at your location",
            features: ["Bike Service", "Car Repair", "Tractor Service", "Doorstep Pickup"],
            price: "Starting ₹299",
            time: "1 hr response",
            providers: 38,
        },
    ];

    return (
        <main className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

            {/* NAVBAR */}
            <nav className="bg-white px-8 py-4 flex justify-between items-center sticky top-0 z-50" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderBottom: '1px solid #f3f4f6' }}>
                <a href="/" className="flex items-center gap-3">
                    <div style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }} className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-lg">S</div>
                    <div>
                        <div style={{ color: '#dc2626' }} className="text-xl font-black tracking-tight leading-none">SERVICEDAIL<span style={{ color: '#f97316' }}>.COM</span></div>
                        <div className="text-xs text-gray-400 mt-0.5">Choose Our Service Partners</div>
                    </div>
                </a>
                <div className="hidden md:flex gap-7 text-sm font-medium text-gray-500">
                    <a href="/" className="hover:text-orange-500 transition">Home</a>
                    <a href="/services" style={{ color: '#f97316' }} className="font-bold">Services</a>
                    <a href="#" className="hover:text-orange-500 transition">Providers</a>
                    <a href="#" className="hover:text-orange-500 transition">About</a>
                    <a href="#" className="hover:text-orange-500 transition">Contact</a>
                </div>
                <div className="flex gap-3">
                    <button style={{ border: '1.5px solid #f97316', color: '#f97316' }} className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-50 transition">Login</button>
                    <button style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} className="px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-sm hover:shadow-md transition">List Your Business</button>
                </div>
            </nav>

            {/* HERO */}
            <section style={{ background: 'linear-gradient(160deg, #fffbf5 0%, #ffedd5 100%)' }} className="py-14 px-8 text-center">
                <h1 className="text-4xl font-black text-gray-900 mb-3">
                    All Services in <span style={{ color: '#f97316' }}>Ballia</span>
                </h1>
                <p className="text-gray-500 text-lg mb-6">500+ verified professionals across 12+ categories</p>
                <div className="flex justify-center">
                    <div className="bg-white rounded-xl p-2 flex gap-2 max-w-xl w-full" style={{ boxShadow: '0 4px 20px rgba(249,115,22,0.12)', border: '1px solid #fed7aa' }}>
                        <input type="text" placeholder="Search any service..." className="flex-1 outline-none text-gray-700 text-sm px-4 py-2 rounded-lg" style={{ backgroundColor: '#fafafa' }} />
                        <button style={{ backgroundColor: '#f97316' }} className="px-6 py-2 rounded-lg text-white font-bold text-sm">Search</button>
                    </div>
                </div>
            </section>

            {/* SERVICES GRID */}
            <section className="py-16 px-8" style={{ backgroundColor: '#fafafa' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map(service => (
                            <div key={service.name} className="bg-white rounded-2xl overflow-hidden group hover:shadow-lg transition-all duration-300" style={{ border: '1px solid #f3f4f6' }}>

                                {/* Card Header */}
                                <div style={{ background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', borderBottom: '1px solid #fed7aa' }} className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div style={{ backgroundColor: 'white', boxShadow: '0 2px 8px rgba(249,115,22,0.15)' }} className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl">
                                                {service.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-black text-gray-800 text-lg">{service.name}</h3>
                                                <p style={{ color: '#f97316' }} className="text-xs font-semibold">{service.providers}+ providers</p>
                                            </div>
                                        </div>
                                        <div style={{ backgroundColor: '#f97316', color: 'white' }} className="text-xs font-bold px-3 py-1 rounded-full">
                                            {service.time}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                                </div>

                                {/* Card Body */}
                                <div className="p-6">
                                    <div className="grid grid-cols-2 gap-2 mb-5">
                                        {service.features.map(f => (
                                            <div key={f} className="flex items-center gap-2">
                                                <div style={{ color: '#f97316' }} className="text-xs">✓</div>
                                                <span className="text-gray-600 text-xs">{f}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid #f3f4f6' }}>
                                        <div>
                                            <span className="text-gray-400 text-xs">Price</span>
                                            <p style={{ color: '#f97316' }} className="font-black text-sm">{service.price}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <a href="https://wa.me/919999999999" style={{ backgroundColor: '#25D366' }} className="px-3 py-2 rounded-lg text-white text-xs font-bold hover:opacity-90 transition">
                                                💬 WhatsApp
                                            </a>
                                            <button style={{ backgroundColor: '#f97316' }} className="px-3 py-2 rounded-lg text-white text-xs font-bold hover:bg-orange-600 transition">
                                                Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg, #ea580c, #f97316)' }} className="py-14 px-8 text-white text-center">
                <h2 className="text-3xl font-black mb-3">Can't find your service?</h2>
                <p className="text-orange-100 mb-6">Contact us and we'll find the right professional for you</p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <a href="https://wa.me/919999999999" className="bg-white font-bold px-6 py-3 rounded-xl text-orange-600 text-sm hover:bg-orange-50 transition">
                        💬 WhatsApp Us
                    </a>
                    <a href="tel:+919999999999" className="border-2 border-white font-bold px-6 py-3 rounded-xl text-white text-sm hover:bg-white hover:text-orange-600 transition">
                        📞 Call Now
                    </a>
                </div>
            </section>

            {/* FOOTER */}
            <footer style={{ backgroundColor: '#111827' }} className="text-white py-8 px-8 text-center">
                <p style={{ color: '#fb923c' }} className="font-black mb-1">SERVICEDAIL.COM</p>
                <p className="text-gray-500 text-xs">© 2026 ServiceDail — Ballia's Trusted Service Platform</p>
            </footer>

        </main>
    );
}