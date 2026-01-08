export default function Hero() {
  return (
    <section className="relative w-full h-[100svh] overflow-hidden bg-black">
      <img
        src="/realbig.new.png"
        alt="Real Big"
        className="absolute top-0 left-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 flex flex-col md:flex-row items-start md:items-center justify-end md:justify-between px-4 md:px-12 pb-24 md:pb-0 z-10">
        <div>
          <h1 className="text-white text-xl md:text-3xl font-commuters font-bold uppercase tracking-wide mb-2">
            NEW YEAR SALE
          </h1>
          <p className="text-white text-sm md:text-lg font-normal uppercase tracking-wider">
            Up to 50% off select styles
          </p>
        </div>
        <a
          href="#sale"
          className="group relative inline-block bg-white text-black text-xs font-normal uppercase tracking-widest px-6 md:px-8 py-3 border border-black hover:border-white overflow-hidden mt-6 md:mt-0"
        >
          <span className="absolute inset-0 bg-black origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out" />
          <span className="relative z-10 group-hover:text-white transition-colors duration-200">
            SHOP NOW
          </span>
        </a>
      </div>
    </section>
  );
}
