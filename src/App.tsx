import React from 'react';

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 glass-nav bg-white/80 dark:bg-slate-900/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center gap-3">
          <img
            alt="Labrador Rescuers Logo"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-primary"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFUzSRL9yGrrOxqsBXjNGASbli6mS2wrv7gArTBd9WThsA_SQPUkJRtqk-L29QTjnjwuJ96K5KMaKFe1L5nrf9tW_9NaYSErpHh8MVbygRe-MSM9jQLW6WZS2gnMi-BHNPZcmteRw-7k2odJSfMBGjxUDxs2x0tNkvQro1m49Ou8GeULPxPTv73fCCL9G0jB5xyGjXkhHaDCPp6gd8g8oyAyGFEp2xDrJS0fg7SsVnxmjuEZhksa3VBfGHbcPRhoVZ8wphSYdDXJaS"
          />
          <div className="hidden md:block">
            <span className="text-xl font-extrabold tracking-tight text-secondary dark:text-white uppercase">Labrador Rescuers</span>
            <p className="text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-bold">Rescue • Rehabilitate • Rehome</p>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-8 font-semibold text-sm">
          <a className="hover:text-primary transition-colors" href="#">Adopt</a>
          <a className="hover:text-primary transition-colors" href="#">Foster</a>
          <a className="hover:text-primary transition-colors" href="#">Volunteer</a>
          <a className="hover:text-primary transition-colors" href="#">Events</a>
          <a className="hover:text-primary transition-colors" href="#">Shop</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-secondary font-bold rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <span className="material-symbols-outlined text-xl">favorite</span>
            Donate
          </button>
          <button className="lg:hidden p-2 text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="flex flex-col lg:flex-row min-h-[85vh]">
      <div className="lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-white dark:bg-slate-900">
        <div className="max-w-xl">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] text-primary bg-primary/10 rounded-full uppercase">Saving Lives Since 2004</span>
          <h1 className="font-display text-5xl lg:text-7xl mb-8 leading-[1.1] text-secondary dark:text-white">
            Every Lab deserves a <span className="text-primary italic">forever</span> home.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            We are a dedicated group of volunteers focused on rescuing, rehabilitating, and rehoming Labrador Retrievers in San Diego and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className="px-8 py-4 bg-secondary dark:bg-primary text-white dark:text-secondary font-bold rounded-xl text-center hover:shadow-xl transition-all" href="#adoptable">Meet Our Dogs</a>
            <a className="px-8 py-4 border-2 border-slate-200 dark:border-slate-700 font-bold rounded-xl text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2" href="#">
              Our Mission <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
      <div className="lg:w-1/2 relative min-h-[400px]">
        <img
          alt="Happy Labrador Retriever"
          className="absolute inset-0 w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZVh3Lc1RgxdUsVRlV4jaTkfliSy1WhjUyMSb8P5sRC1zpXPJvXE20aluRWSXT0VR9d8gdyzAGRHxrC8rBncTRbkh_RKdaovU5d6arCDT_nqdkyc9mNhO1h3-ALBUUq1-_wX4828OB-cWgLYGaP4m2z9NhzK4Lqlj-LTk-6JVfJiaKzOzaN9uqBznJPjBGpk2xdz5tn68G7OIreJCB5iiOR90Rup-_wLTyen3A-UYFb2TGeisXkmliyBYmZ7BpGgWcoY1DKscnViYQ"
        />
        <div className="absolute bottom-10 left-10 right-10 p-6 glass-nav bg-white/10 border border-white/20 rounded-2xl backdrop-blur-md">
          <p className="text-white italic text-lg">"The best therapist has fur and four legs. We help you find yours."</p>
        </div>
      </div>
    </div>
  </section>
);

const AdoptableLabs = () => (
  <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="adoptable">
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
      <div className="max-w-2xl">
        <h2 className="font-display text-4xl lg:text-5xl text-secondary dark:text-white mb-4">Adoptable Labs</h2>
        <p className="text-slate-600 dark:text-slate-400">These sweet souls are waiting for their perfect match. Could it be you?</p>
      </div>
      <a className="text-secondary dark:text-primary font-bold flex items-center gap-2 group" href="#">
        View All Dogs
        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
      </a>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        {
          name: "Oso",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3Z_P17h7TPyhrEc3fK9BA3BEyTfdCefTdHamxeqVjQFf0h-L_fFhfz0ZCPE6DvooA_lHKIqKefG-WmCqNXEl0UMvhSo2YR2xLUtBIZclKPxIpRqcWOJ044XcXJeodCMkgFqOLMfPjXRVEsNYa0PbsKyTTDmpJfV-qChJR9o_1y9In6rvgZGUfnBOtzoOiR7Qp4oD0D6IOpd3kRCQN-4Is5TuvykAaFsLFcPrBaeROdWrU4qANqDdk0gEMmMjeZTgyMJu0GEciIgec",
          tags: ["Good with Kids", "4 Years Old"],
          description: "A gentle giant with a heart of gold. Oso loves long walks and quiet evenings on the couch."
        },
        {
          name: "Bella",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA-k2Ggf3XfZ--D5ITyaE8jU4eNj41IrLkEBPGm5-Q1l269bO4bME4L27o6VmgX0II9DfzLSihf7iIJCdzZ8RvVzC2w4dqiypES-d4R7YhqsS13bNeoS7rANsp8tLvyZliIYCjrM4coUN2lV5OF3HVRo9gnnBAL5chxulruyLcFWgpLHIh4flMr9f-7UPUMqe_posJlmL9STjjl1e5xsQZXibKTzcGKE09F-zx3UxsdgFW1HCDC3dpBC-m7OWFF2KxXvuPHkDR4138",
          tags: ["Active Energy"],
          description: "High energy and always ready for adventure! Bella is looking for an active family to play fetch with."
        },
        {
          name: "Charlie",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChUKKrkd2295AhMw29zxpKe9Q_BRVAxyBkkTNfgHxhQs24cbYscHiIuSQkMGZVZW05buH4InVNMjdUX4vv0Apmk41sRlPkrMWECrgNXwwPRQGHOUwu8bFPcw-JH4mqgO6NUeF5PRPC0zCCf9UL8K6A_hNWE-N2UEoV1NnABbFKXvu3MeUi6vKke2jNi3Z3IRM5TI93u3M2S_PFMYPjbYdqokxiu-yRARoG0p-cf7dZs_2E0a63AyVJPlsZSA1ELDEnxqe2K6dgd-WC",
          tags: ["Senior Sweetheart"],
          description: "Charlie is a refined senior looking for a cozy bed and someone to give him endless ear scratches."
        }
      ].map((dog) => (
        <div key={dog.name} className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 dark:border-slate-700">
          <div className="relative h-96 overflow-hidden">
            <img
              alt={`${dog.name} the Labrador`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src={dog.image}
            />
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {dog.tags.map((tag, idx) => (
                <span key={idx} className={`px-3 py-1 ${tag.includes('Years') ? 'bg-primary/90' : 'bg-white/90'} backdrop-blur shadow-sm rounded-full text-xs font-bold text-secondary flex items-center gap-1`}>
                  <span className="material-symbols-outlined text-sm text-green-500">
                    {tag.includes('Energy') ? 'bolt' : tag.includes('Years') ? 'home' : 'verified'}
                  </span>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-2">{dog.name}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              {dog.description}
            </p>
            <button className="w-full py-3 border-2 border-secondary dark:border-primary text-secondary dark:text-primary font-bold rounded-xl hover:bg-secondary hover:text-white dark:hover:bg-primary dark:hover:text-secondary transition-all">
              Meet {dog.name}
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Events = () => (
  <section className="py-24 bg-secondary text-white relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 hero-pattern"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <h2 className="font-display text-4xl lg:text-5xl mb-6">Upcoming Events</h2>
          <p className="text-slate-300 mb-10 text-lg">Join us at our next adoption event! Meet our volunteers and see some of our labs in person.</p>
          <div className="space-y-6">
            <div className="p-6 bg-white/10 border border-white/10 rounded-2xl flex gap-6 items-start">
              <div className="bg-primary text-secondary w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold uppercase">Feb</span>
                <span className="text-2xl font-extrabold leading-none">07</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Petco Adoption Fair</h4>
                <p className="text-slate-300 text-sm mb-3">11:00 AM - 1:00 PM • Carlsbad, CA</p>
                <button className="text-primary text-sm font-bold flex items-center gap-1">Details & RSVP <span className="material-symbols-outlined text-sm">open_in_new</span></button>
              </div>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex gap-6 items-start">
              <div className="bg-white/10 text-white w-16 h-16 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold uppercase text-slate-400">Mar</span>
                <span className="text-2xl font-extrabold leading-none">15</span>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-1">Paws in the Park</h4>
                <p className="text-slate-300 text-sm mb-3">10:00 AM - 3:00 PM • Balboa Park</p>
                <button className="text-slate-400 text-sm font-bold flex items-center gap-1">Coming Soon</button>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 w-full">
          <div className="bg-slate-800 rounded-3xl h-[450px] overflow-hidden border border-white/10 relative shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200')] bg-cover opacity-50 grayscale contrast-125"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -top-12 -left-6 bg-white text-secondary px-4 py-2 rounded-lg text-xs font-bold shadow-xl animate-bounce">
                  Petco Carlsbad
                </div>
                <div className="w-10 h-10 bg-primary rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-sm">pets</span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-6 right-6 flex flex-col gap-2">
              <button className="w-10 h-10 bg-white rounded-lg text-secondary flex items-center justify-center shadow-lg"><span className="material-symbols-outlined">add</span></button>
              <button className="w-10 h-10 bg-white rounded-lg text-secondary flex items-center justify-center shadow-lg"><span className="material-symbols-outlined">remove</span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Shop = () => (
  <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div className="bg-primary/10 dark:bg-slate-800/50 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden border border-primary/20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 flex gap-6">
          <div className="flex-1 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
              <img
                alt="LR Hoodie"
                className="w-full h-48 object-cover rounded-xl mb-4"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo1iVEJa8Dh7JItfljNwLX61ytsBEzCYUhLWaCDgogPi21YdoxHPaT7jB1KT4UJcVuZHkQXHGrCik_gISAw6eCO6944vVki24dy40tlDtFXx8EP5-E_JkSbmMu2j97alGChFMksGZ2sb_nVSVu0GFs8qP-ZmZXwov10EWXM3qUZJ41mmCPX4sk1Pc9Gi2rxZucGp6Fa2A4-g_t88K8X37o5gkSyVAaHOcPf6HRRRfQ8kWYDKxqGM-kPEaCnK8RUVEqY4BX-H-phaRm"
              />
              <h4 className="font-bold">Official LR Hoodie</h4>
              <p className="text-slate-500 text-sm mb-4">Warm & cozy for beach walks.</p>
              <span className="text-secondary dark:text-white font-bold">$45.00</span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
              <img
                alt="Leash"
                className="w-full h-48 object-cover rounded-xl mb-4"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVclcNO9MjqB0cwgdf4eMvRJLrZpgI3EOwPdz9yadtWmlVoTff39V2uUTB-L2HdAY3peZ0sNXo4sCPBy9Yk06xgShJlc8Qf38M_juGiiyFF3zQxbCXBP3oPlA7tM8WsIslvG1TgkC9rJgsoHMNn5gqz9Hb1DdfdKKOFbClhJ7ltxNETh8dET7-ode2r9mzhP47ocukKAISVjtWqTMvnya2HCvkDTXnxK0Jxi5TzaDYqHKCJQLOwHP_WwcxamdgS2VCrmgGfVwOaYdK"
              />
              <h4 className="font-bold">Durable Leash</h4>
              <p className="text-slate-500 text-sm mb-4">6ft reflecty safety rope.</p>
              <span className="text-secondary dark:text-white font-bold">$22.00</span>
            </div>
          </div>
          <div className="flex-1 mt-12">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
              <img
                alt="Collars"
                className="w-full h-64 object-cover rounded-xl mb-4"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCSGZW4nhqaNygbcFWCUAEdIB8NHPQ1U3iKyE5fCHnIUePyqCwh2rCPXaYbUiigOzCxVvP3rDgV0y8wNSwgdu8ZwJGPwPZQioFE4w0QFJMZz8Z5vAzRnq-FQTorm02DpBkm9p-7opUzLL3TFkOCXeou-HcVe5GPLokgtAvTRZnXJKbjnAcW1D832ML6P1Yz_WZtr8eidSvJQpwIWL9SRKPvKARlsrb8z2GJefC5PFmJydpb99_Z-RsCDjYadfNPIg0LJQoDzgx2LuL"
              />
              <h4 className="font-bold">Classic Collars</h4>
              <p className="text-slate-500 text-sm mb-4">Available in 4 LR colors.</p>
              <span className="text-secondary dark:text-white font-bold">$18.00</span>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-4xl lg:text-5xl mb-6 text-secondary dark:text-white">Shop Lab Gear</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">Support our rescue efforts by sporting our official gear. 100% of proceeds go directly to veterinary care and boarding.</p>
          <button className="px-10 py-4 bg-secondary text-white dark:bg-primary dark:text-secondary font-bold rounded-xl flex items-center gap-3 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined">shopping_bag</span>
            Visit the Store
          </button>
          <div className="mt-12 pt-12 border-t border-slate-200 dark:border-slate-700 flex gap-8">
            <div>
              <p className="text-2xl font-bold text-secondary dark:text-white">$12k+</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">Raised this year</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary dark:text-white">5k+</p>
              <p className="text-sm text-slate-500 uppercase tracking-wide">Orders shipped</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 dark:bg-slate-950 pt-24 pb-12 border-t border-slate-200 dark:border-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-8">
            <img
              alt="Labrador Rescuers"
              className="h-10 w-10 rounded-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUF5_wPzp2IPaV4B-aX1ZpIR06LEyci82acTSyBIGJsEHXWv-2RIxMRMQ6pkn491GngnLP9msCKsZO92KnOv4WGsh9xLMqeKAT-W9WEQL5tlZDwsvlAL9NxE-Zxym9kRkQVRK5i93dpuC1-MiywRSm4KYUi0pSXuTrKmgjpXAF8V1wOko6xwIDPzpvFhJAUyHfqJ2FrtaSuIfk10DS86XMe8d8H28D8NshZRY0_4ZDVtHI5my_rVHeOwjp5O7CKfzl3RvQZJ1WN2kH"
            />
            <span className="text-xl font-bold tracking-tight text-secondary dark:text-white uppercase">Labrador Rescuers</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">A non-profit 501(c)3 organization dedicated to the noble cause of rescuing and rehoming Labrador Retrievers since 2004.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all" href="#">
              <span className="material-symbols-outlined text-xl">facebook</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all" href="#">
              <span className="material-symbols-outlined text-xl">camera</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-secondary transition-all" href="#">
              <span className="material-symbols-outlined text-xl">smart_display</span>
            </a>
          </div>
        </div>
        <div>
          <h5 className="font-bold mb-6 text-secondary dark:text-white uppercase tracking-widest text-sm">Quick Links</h5>
          <ul className="space-y-4 text-slate-500 dark:text-slate-400">
            <li><a className="hover:text-primary" href="#">Adoption Process</a></li>
            <li><a className="hover:text-primary" href="#">Success Stories</a></li>
            <li><a className="hover:text-primary" href="#">Foster a Dog</a></li>
            <li><a className="hover:text-primary" href="#">Volunteer Opportunities</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6 text-secondary dark:text-white uppercase tracking-widest text-sm">Contact</h5>
          <ul className="space-y-4 text-slate-500 dark:text-slate-400">
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary">mail</span>
              doginfo@labrescuers.org
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary">call</span>
              (619) 819-0234
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <span>5965 Village Way, Ste E105 - 148<br/>San Diego, CA 92130</span>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6 text-secondary dark:text-white uppercase tracking-widest text-sm">Trust</h5>
          <div className="grid grid-cols-2 gap-4">
            <img
              alt="Platinum Transparency"
              className="rounded opacity-70 grayscale hover:grayscale-0 transition-all"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_VSTlZMHcFQRKIOAphFkqx-q3SJ2A9z8rArwi2tKOCW6tzFLlSjAPR39l8CSNO2fyQhB9DPmgejaL4kr1JNVbEb9Q4ysFPmytz5aBZ3InGqpH3iLowce9nXKgay5idhh7O_LQ0c7Pf5mZe8YvIU6sfdkl5KJR5WrG_1Sq6yLUuRomZSpNagrVjXwWviZUYIzdQhB0faHiafkQosYyMRu6wDMu2VjA28jbgQ_ARY1lF6TS-uI6Z_cI25ujoovcfBvuncZeeBDgUnMz"
            />
            <img
              alt="Top Rated Nonprofit"
              className="rounded opacity-70 grayscale hover:grayscale-0 transition-all"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA46bD_qdZ_1cx3FGZkmoHvhf6KqZtFWXDnO3IBxxiwL0xQYs-OSdD64cMJq61RrVJdLBcbRsVCKn-zuIXQsmjajjr1hvf-3nqP7yJoXgyy-dpn09BEatdY6VRb-HnhNJgOZUJ99OFK7sscce1BHkJxNwu3faLJpRJN1LBNoMlUPjry44xeRws5aCtryd1Xu22qHKXpKncATk9bRSbs6Nbv8_SmRbm2Is8ePGbstr5ewIYSFpYq7U3p1dfhaWO5bBpOnkAlG1yY28aa"
            />
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© 2024 Labrador Rescuers. All rights reserved.</p>
        <div className="flex gap-8">
          <a className="hover:text-primary" href="#">Privacy Policy</a>
          <a className="hover:text-primary" href="#">Accessibility</a>
        </div>
      </div>
    </div>
  </footer>
);

const ScrollToTop = () => (
  <a className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-secondary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40" href="#">
    <span className="material-symbols-outlined">arrow_upward</span>
  </a>
);

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AdoptableLabs />
      <Events />
      <Shop />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
