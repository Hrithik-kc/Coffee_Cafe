export default function VisitUs() {
  return (
    <section
      id="visit-us"
      aria-labelledby="visit-us-heading"
      className="relative w-full bg-[#0C0F14] text-slate-100 pt-14 pb-20 sm:pt-20 sm:pb-24 px-6 sm:px-10 lg:px-14 font-sans"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Editorial Section Header matching MenuSection layout */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#F3C68F]">
              ROASTERY &amp; ESPRESSO BAR
            </p>
            <h2
              id="visit-us-heading"
              className="mt-3 font-bold text-4xl sm:text-5xl lg:text-[3.5rem] tracking-wide leading-[1.08] text-white"
            >
              Your Next Stop{" "}
              <span className="text-crema-gradient">Awaits</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-slate-300/80">
            Step inside our Mangaluru roastery for single-origin pour-overs,
            warm hospitality, and unhurried morning rituals.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left Column: Google Maps */}
          <div className="w-full h-[460px] sm:h-[540px] lg:h-full lg:min-h-[580px] rounded-2xl overflow-hidden border border-white/10 bg-[#10141A] shadow-[0_18px_45px_rgba(4,6,10,0.65)]">
            <iframe
              title="Big Cup Cafe & Roastery — Mangaluru Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d74927.61689029814!2d74.79743603501336!3d12.911971915483347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a4c37bf488f%3A0x827bbc7a74fcfe64!2sMangaluru%2C%20Karnataka!5e1!3m2!1sen!2sin!4v1796317667649!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-full w-full [filter:grayscale(20%)_contrast(110%)]"
            />
          </div>

          {/* Right Column: Info Blocks */}
          <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:flex lg:flex-col lg:gap-10">
            {/* Address */}
            <div className="info-item rounded-2xl border border-white/10 bg-[#10141A]/80 p-6">
              <h3 className="text-[#F3C68F] text-xl mb-3 font-semibold tracking-tight">
                Address
              </h3>
              <p className="leading-relaxed text-[0.95rem] text-slate-300/85">
                Big Cup Cafe &amp; Roastery
                <br />
                Mysore - Madikeri Rd, Sampigekatte
                <br />
                Mangaluru, Karnataka, India
              </p>
            </div>

            {/* Operating Hours */}
            <div className="info-item rounded-2xl border border-white/10 bg-[#10141A]/80 p-6">
              <h3 className="text-[#F3C68F] text-xl mb-3 font-semibold tracking-tight">
                Operating Hours
              </h3>
              <p className="leading-relaxed text-[0.95rem] text-slate-300/85">
                Monday - Friday: 7:00 AM - 9:00 PM
                <br />
                Saturday - Sunday: 8:00 AM - 10:00 PM
              </p>
              <p className="italic text-[0.85rem] mt-2 text-slate-400">
                *Holiday hours may vary.
              </p>
            </div>

            {/* Parking */}
            <div className="info-item rounded-2xl border border-white/10 bg-[#10141A]/80 p-6 md:col-span-2 lg:col-span-1">
              <h3 className="text-[#F3C68F] text-xl mb-3 font-semibold tracking-tight">
                Parking
              </h3>
              <p className="leading-relaxed text-[0.95rem] text-slate-300/85">
                Free on-site customer parking available at the rear entrance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
