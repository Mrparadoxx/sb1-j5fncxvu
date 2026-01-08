export default function EditorialCollage() {
  return (
    <section className="bg-white py-20">
      <div className="w-full px-6">
        <h2 className="text-brand text-3xl md:text-5xl lg:text-6xl mb-8 md:mb-12">
          SS26 COLLECTION
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-3 aspect-[3/4] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="SS26 Collection 1"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="md:col-span-6 aspect-[4/3] md:aspect-auto overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="SS26 Collection 2"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="md:col-span-3 aspect-[3/4] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="SS26 Collection 3"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-black text-white text-brand text-sm px-10 py-4 border border-black hover:bg-white hover:text-black transition-all duration-300">
            EXPLORE COLLECTION
          </button>
        </div>
      </div>
    </section>
  );
}
