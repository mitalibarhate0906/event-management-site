'use client';

export default function Sports() {
  return (
    <section className="py-[160px] bg-on-background text-surface relative overflow-hidden z-20" id="sports">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(212,175,55,0.05)_50%,transparent_75%)] bg-[length:100px_100px] parallax-bg" data-parallax-speed="0.1"></div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 reveal active section-observer">
          <div className="max-w-2xl">
            <span className="text-primary-container font-label-sm text-label-sm tracking-[0.3em] uppercase block mb-4">Athleticism</span>
            <h2 className="font-headline-lg text-headline-lg text-surface mb-6">Managing Sports Events with Energy &amp; Precision</h2>
            <p className="font-body-md text-body-md text-surface-container-high/60">
              We bring high-stakes professionalism to the arena. From championship logistics to tournament broadcasting support, we manage the thrill of the game.
            </p>
          </div>
          <div className="hidden md:flex gap-4">
            <button 
              className="w-12 h-12 rounded-full border border-surface/20 flex items-center justify-center hover:bg-primary-container hover:border-primary-container transition-all"
              onClick={() => typeof window !== 'undefined' && alert('Previous highlight')}
            >
              <span className="material-symbols-outlined">west</span>
            </button>
            <button 
              className="w-12 h-12 rounded-full border border-surface/20 flex items-center justify-center hover:bg-primary-container hover:border-primary-container transition-all"
              onClick={() => typeof window !== 'undefined' && alert('Next highlight')}
            >
              <span className="material-symbols-outlined">east</span>
            </button>
          </div>
        </div>
        
        {/* Sports Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[700px] reveal active section-observer" style={{ transitionDelay: '200ms' }}>
          
          <div className="md:col-span-2 md:row-span-2 relative overflow-hidden group hover-card-depth rounded-xl h-[350px] md:h-auto">
            <img 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxnh3_AdCidpk_lEc9vFbcKOzXiT7q8r2s5G_qYcpYPHliDZCe5u2sNQ9FDPwm69BXGzPm5VyYLz3qHTAXl94MgZDvi_eYS3hzuXmetGTjGmfReHtkJoo4PjZ7nkIg0vrqHoaEThfmrlMocPp1Xs_T0Nkdgmyd8T4H2Z1UGeOnvvVf10rRg1gIdOPpw3LDx0K9v8N_cIxznb3bOc9yWtPjRLuWsvbUG-JXqtWjpUH_EZfdG_Ni2uDwJUOptv7FtsfbfXAnFFsEDaDU" 
              alt="Outdoor Tournament sports collage"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background to-transparent opacity-80"></div>
            <div className="absolute bottom-8 left-8">
              <span className="px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold tracking-widest uppercase mb-4 inline-block">Championships</span>
              <h4 className="font-headline-md text-surface">Outdoor Tournaments</h4>
            </div>
          </div>

          <div className="relative overflow-hidden group hover-card-depth rounded-xl h-[220px] md:h-auto">
            <img 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIaFi_7XAEGhXmviFggvspsKWkxxOHtIRKaN3OYyYX1zhgors-d8T2XV0Pu7AsuiqbUWseZ9jIEhIWa3XjHGZvbGRPMQkhXd7kmzhJrfBQXDLqowbMIOym38US5UdJlIYeGzlYBNEWkQ6q8W7e4t3s1Bx0vwUMvj59vtmtnymPE_V-IkwpZn-smnyAnfmelp3Oz7teT4N0rDX9avqUgOXTwtMS32prJ5kmPFVo6Mb1yYtG9eG7OuRMWpaPG64KcwUJ7rbfmY2vGr_T" 
              alt="Indoor Basketball Arena stadium lighting"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background to-transparent opacity-60"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="font-headline-md text-[20px] text-surface">Indoor Sports</h4>
            </div>
          </div>

          <div className="relative overflow-hidden group hover-card-depth rounded-xl h-[220px] md:h-auto">
            <img 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4W3WGVJK8azmVAToO5xlOSsulziM49wiuEoafI8RAY8nlgaLHECF50Oc2AbZuDuWT43NqwWbm1Ae6j9coCDQXNoy6CjjrLoaGZlslGYRwYCoWDiFFbO_QWY1gZxnP4ygRNu4i38D7bbRpip5wKkAQoRTgP1mD6z_-uAeETWdrvwYXwcyK8IlC6RryNdIBW0sHqcpvV6TIql6J_tp59G6XfRwFGpbVGBTznabAnZEvV1VANQc1Yo5V57l3XCc15OKRP-I6YJqfwir6" 
              alt="Track athletes start block sunset run"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background to-transparent opacity-60"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="font-headline-md text-[20px] text-surface">Athletic Events</h4>
            </div>
          </div>

          <div className="md:col-span-2 relative overflow-hidden group hover-card-depth rounded-xl h-[250px] md:h-auto">
            <img 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnKdvP19plgCKvBNTgQCP8bLVMT0aYA7vzAFR97SHNHoyzDFxT0aT_rBFy9rX9QVN92F9HQc1niYZxsrgD29NN-v6OWwyM28CMeQvDXWF4NsCR0-7TAJbZ2sYue6MLGIw2oCd6paZcjXIkus9U69gvbRr9VQGItTxq_5wWIAUHmq3Ak52MnpL6hx8Zgl86OAd3b_ac18TpdywszVrUlqAEucPOlhcFmMjAyTFbNhIHEAqQrB-SY_n_4CL1iW6b78ZhBDD0H7mVkBEQ" 
              alt="Rowing team-building activity on lake"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background to-transparent opacity-60"></div>
            <div className="absolute bottom-6 left-6">
              <h4 className="font-headline-md text-[24px] text-surface">Team Competitions</h4>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
