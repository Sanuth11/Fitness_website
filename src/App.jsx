export default function FitByArjunWebsite() {
  const headingClass = "font-black tracking-tight leading-[0.95]";
  const sectionTitle = "text-4xl md:text-6xl font-black tracking-tight leading-none";
  const whatsappLink = "https://wa.me/918074635238?text=Hi%20Arjun%2C%20I%20want%20to%20start%20my%20fitness%20transformation";

  const transformations = [
    {
      name: "Rahul",
      result: "-12kg in 90 Days",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Aman",
      result: "+8kg Lean Muscle",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Vikram",
      result: "6 Pack Transformation",
      image:
        "https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const testimonials = [
    {
      name: "Karan",
      text: "Best decision I made. The coaching was personalized and motivating.",
    },
    {
      name: "Rohit",
      text: "I lost fat without starving myself. Amazing support and accountability.",
    },
    {
      name: "Ankit",
      text: "The workouts were simple, effective, and sustainable.",
    },
  ];

  const programs = [
    {
      title: "Fat Loss Program",
      price: "₹4,999",
      features: [
        "Custom Diet Plan",
        "Workout Routine",
        "Weekly Check-ins",
        "WhatsApp Support",
      ],
    },
    {
      title: "Muscle Gain Program",
      price: "₹6,999",
      features: [
        "Lean Bulk Nutrition",
        "Strength Training Plan",
        "Progress Tracking",
        "Daily Guidance",
      ],
    },
    {
      title: "1-on-1 Coaching",
      price: "₹11,999",
      features: [
        "Direct Coach Access",
        "Weekly Calls",
        "Complete Personalization",
        "Priority Support",
      ],
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden font-[Inter] selection:bg-green-400 selection:text-black">
      {/* Floating WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 transition-all duration-300 shadow-2xl rounded-full px-5 py-4 font-bold"
      >
        WhatsApp
      </a>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-16">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-green-500/40 bg-green-500/10 backdrop-blur-md text-green-300 mb-8 text-xs md:text-sm tracking-[0.3em] uppercase font-semibold shadow-lg">
              Online Fitness Coaching
            </div>

            <h1 className={`text-6xl md:text-8xl ${headingClass} mb-8 max-w-2xl text-center lg:text-left`}>
              Build Your
              <span className="text-green-400"> Dream Physique </span>
              With FitByArjun
            </h1>

            <p className="text-zinc-300 text-lg md:text-2xl mb-10 max-w-xl leading-relaxed font-light tracking-wide text-center lg:text-left">
              Personalized online coaching designed for fat loss, muscle gain,
              confidence, and long-term transformation.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">
              <a
                href="#contact"
                className="bg-green-400 hover:scale-105 hover:bg-green-300 text-black px-10 py-5 rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_0_40px_rgba(74,222,128,0.35)]"
              >
                Start Your Transformation
              </a>

              <a
                href="#transformations"
                className="border border-white/15 bg-white/5 backdrop-blur-md hover:border-green-400 hover:bg-white/10 px-10 py-5 rounded-2xl font-semibold transition-all duration-300"
              >
                View Results
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute w-[28rem] h-[28rem] bg-green-400/20 blur-[120px] rounded-full top-10" />
            <img
              src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop"
              className="relative rounded-[32px] shadow-[0_20px_80px_rgba(0,0,0,0.8)] border border-white/10 max-h-[760px] object-cover backdrop-blur-md"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 border-y border-white/10 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center">
          {[
            ["250+", "Clients Transformed"],
            ["5+", "Years Experience"],
            ["97%", "Success Rate"],
            ["24/7", "Support"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-5xl md:text-6xl font-black text-green-400 mb-3 tracking-tight">{value}</div>
              <div className="text-gray-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={sectionTitle}>Coaching Programs</h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light tracking-wide">
              Choose the transformation path that fits your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {programs.map((program) => (
              <div
                key={program.title}
                className="bg-gradient-to-b from-zinc-900 to-black border border-white/10 rounded-[32px] p-9 hover:border-green-400/60 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_80px_rgba(74,222,128,0.15)] backdrop-blur-md"
              >
                <h3 className="text-4xl font-black mb-5 tracking-tight">{program.title}</h3>
                <div className="text-6xl font-black text-green-400 mb-8 tracking-tight">
                  {program.price}
                </div>

                <ul className="space-y-4 mb-8 text-gray-300">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="text-green-400">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="block w-full text-center bg-green-500 hover:bg-green-400 text-black py-4 rounded-2xl font-bold"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS */}
      <section
        id="transformations"
        className="py-24 px-6 bg-zinc-950 border-y border-white/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={sectionTitle}>Client Transformations</h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light tracking-wide">
              Real people. Real results. Real consistency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {transformations.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-[32px] border border-white/10 bg-black hover:-translate-y-3 transition-all duration-500 hover:shadow-[0_20px_80px_rgba(255,255,255,0.08)]"
              >
                <img
                  src={item.image}
                  className="h-[430px] w-full object-cover hover:scale-110 transition-transform duration-700"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                  <p className="text-green-400 font-semibold">{item.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={sectionTitle}>What Clients Say</h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light tracking-wide">
              Trusted by hundreds of transformation clients.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="bg-gradient-to-b from-zinc-900 to-black rounded-[32px] border border-white/10 p-10 hover:border-green-400/40 transition-all duration-500"
              >
                <div className="text-green-400 text-7xl mb-8 leading-none">“</div>
                <p className="text-gray-300 mb-6 leading-relaxed">{item.text}</p>
                <div className="font-bold text-lg">{item.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto rounded-[40px] overflow-hidden relative border border-green-500/20 shadow-[0_20px_100px_rgba(74,222,128,0.12)]">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent" />

          <div className="relative z-10 p-14 md:p-24 text-center backdrop-blur-md">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[0.95]">
              Your Transformation Starts Today
            </h2>

            <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
              Stop guessing. Start training with a proven system designed to
              build discipline, confidence, and a physique you’re proud of.
            </p>

            <a
              href="#contact"
              className="inline-block bg-green-500 hover:bg-green-400 text-black px-10 py-5 rounded-2xl text-lg font-black"
            >
              Apply For Coaching
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-green-400 uppercase tracking-widest mb-4 font-semibold">
              Limited Slots Available
            </div>

            <h2 className="text-5xl font-black mb-6 leading-tight">
              Apply For Online Coaching
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Fill out the quick application form and connect directly with
              Arjun on WhatsApp to begin your transformation journey.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink, "_blank");
            }}
            className="bg-gradient-to-b from-zinc-950 to-black border border-white/10 rounded-[32px] p-10 space-y-6 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
          >
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-green-400 focus:bg-zinc-900 transition-all duration-300 text-lg backdrop-blur-md"
            />

            <input
              type="number"
              placeholder="Age"
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-green-400 focus:bg-zinc-900 transition-all duration-300 text-lg backdrop-blur-md"
            />

            <input
              type="text"
              placeholder="Fitness Goal"
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-green-400 focus:bg-zinc-900 transition-all duration-300 text-lg backdrop-blur-md"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-green-400 focus:bg-zinc-900 transition-all duration-300 text-lg backdrop-blur-md"
            />

            <button
              type="submit"
              className="w-full bg-green-400 hover:bg-green-300 hover:scale-[1.02] transition-all duration-300 text-black py-5 rounded-2xl font-black text-lg shadow-[0_0_40px_rgba(74,222,128,0.35)]"
            >
              Submit & Connect on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/10 text-center text-zinc-500 text-sm tracking-wider uppercase bg-black">
        © 2026 FitByArjun — Online Fitness Coaching
      </footer>
    </div>
  );
}
