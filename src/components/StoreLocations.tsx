import { MapPin } from 'lucide-react';

const stores = [
  {
    city: 'NEW YORK',
    address: '125 FIFTH AVENUE',
    phone: '+1 (212) 555-0123',
  },
  {
    city: 'LOS ANGELES',
    address: '8500 MELROSE AVENUE',
    phone: '+1 (323) 555-0456',
  },
];

export default function StoreLocations() {
  return (
    <section className="bg-black text-white py-20">
      <div className="w-full px-6">
        <h2 className="text-brand text-3xl md:text-5xl lg:text-6xl mb-10 md:mb-16 text-center">
          VISIT OUR STORES
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-8">
            {stores.map((store, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-brand text-xl">
                  {store.city}
                </h3>
                <p className="text-[#8B8B8B] text-sm tracking-wide">
                  {store.address}
                </p>
                <p className="text-[#8B8B8B] text-sm">
                  {store.phone}
                </p>
                <button className="flex items-center gap-2 border border-white text-white text-brand text-xs px-6 py-3 hover:bg-white hover:text-black transition-all duration-300">
                  <MapPin className="w-4 h-4" />
                  SEE LOCATION
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 aspect-square overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Real Big Store"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h3 className="text-brand text-xl">
                MIAMI
              </h3>
              <p className="text-[#8B8B8B] text-sm tracking-wide">
                1200 OCEAN DRIVE
              </p>
              <p className="text-[#8B8B8B] text-sm">
                +1 (305) 555-0789
              </p>
              <button className="flex items-center gap-2 border border-white text-white text-brand text-xs px-6 py-3 hover:bg-white hover:text-black transition-all duration-300">
                <MapPin className="w-4 h-4" />
                SEE LOCATION
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
