import { Music2 } from 'lucide-react';

export default function Engagement() {
  return (
    <section className="bg-[#F8F8F8] py-20">
      <div className="w-full px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="https://images.pexels.com/photos/1936848/pexels-photo-1936848.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Newsletter"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="relative p-8 md:p-12 lg:p-16 text-white space-y-6">
              <h3 className="text-brand text-2xl md:text-3xl lg:text-4xl">
                STAY IN
                <br />
                THE KNOW
              </h3>
              <p className="text-sm text-white/80 tracking-wide max-w-md">
                Subscribe to our newsletter for exclusive access to new drops, special offers, and style inspiration.
              </p>

              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-white text-black px-4 py-3 text-sm placeholder-[#8B8B8B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-black text-brand text-xs px-6 py-4 border border-white hover:bg-transparent hover:text-white transition-all duration-300"
                >
                  SIGN UP
                </button>

                <label className="flex items-start gap-3 text-xs text-white/70 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1"
                  />
                  <span>
                    I agree to receive marketing emails and accept the privacy policy
                  </span>
                </label>
              </form>
            </div>
          </div>

          <div className="bg-black text-white p-8 md:p-12 lg:p-16 relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                <Music2 className="w-6 h-6 md:w-8 md:h-8" />
                <h3 className="text-brand text-2xl md:text-3xl lg:text-4xl">
                  REAL BIG
                  <br />
                  PLAYLIST
                </h3>
              </div>

              <p className="text-sm text-white/80 tracking-wide max-w-md">
                Experience the sound of Real Big. Our curated playlist features the tracks that define our culture and inspire our collections.
              </p>

              <button className="border border-white text-white text-brand text-xs px-8 py-4 hover:bg-white hover:text-black transition-all duration-300">
                LISTEN NOW
              </button>
            </div>

            <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#E63946] to-transparent rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
