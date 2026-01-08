import { useState } from 'react';

interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

interface Product {
  id: number;
  name: string;
  colors: ProductColor[];
  sizes: string[];
  originalPrice: number;
  salePrice: number;
  discount: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'WET WEATHER ZIP CARDIGAN',
    colors: [
      { name: 'Grey', hex: '#9A9A9A', image: 'https://images.pexels.com/photos/6311652/pexels-photo-6311652.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Navy', hex: '#1E3A5F', image: 'https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    originalPrice: 169.95,
    salePrice: 50.95,
    discount: 70,
  },
  {
    id: 2,
    name: 'BLACK RIYO SCARF',
    colors: [
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/6046183/pexels-photo-6046183.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Grey', hex: '#6B6B6B', image: 'https://images.pexels.com/photos/6046226/pexels-photo-6046226.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['ONE SIZE'],
    originalPrice: 119.95,
    salePrice: 47.95,
    discount: 60,
  },
  {
    id: 3,
    name: 'SHADOW GREEN DIAMOND KNIT CARDIGAN',
    colors: [
      { name: 'Olive', hex: '#6B7B5E', image: 'https://images.pexels.com/photos/6764007/pexels-photo-6764007.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Charcoal', hex: '#3D3D3D', image: 'https://images.pexels.com/photos/6764040/pexels-photo-6764040.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Cream', hex: '#E8E4DC', image: 'https://images.pexels.com/photos/6764012/pexels-photo-6764012.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    originalPrice: 179.95,
    salePrice: 53.95,
    discount: 70,
  },
  {
    id: 4,
    name: 'SEAL BEIGE FADED MONOGRAM AMBA JEANS',
    colors: [
      { name: 'Light Wash', hex: '#A8B4BC', image: 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Dark Wash', hex: '#2C3E50', image: 'https://images.pexels.com/photos/4210860/pexels-photo-4210860.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/4210857/pexels-photo-4210857.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    originalPrice: 139.95,
    salePrice: 55.95,
    discount: 60,
  },
  {
    id: 5,
    name: 'PREMIUM WOOL OVERCOAT',
    colors: [
      { name: 'Camel', hex: '#C4A77D', image: 'https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Charcoal', hex: '#363636', image: 'https://images.pexels.com/photos/6626999/pexels-photo-6626999.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Navy', hex: '#1B2838', image: 'https://images.pexels.com/photos/6626967/pexels-photo-6626967.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    originalPrice: 299.95,
    salePrice: 119.95,
    discount: 60,
  },
  {
    id: 6,
    name: 'ESSENTIAL COTTON HOODIE',
    colors: [
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/6311600/pexels-photo-6311600.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Grey', hex: '#808080', image: 'https://images.pexels.com/photos/6311586/pexels-photo-6311586.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'White', hex: '#F5F5F5', image: 'https://images.pexels.com/photos/6311593/pexels-photo-6311593.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    originalPrice: 89.95,
    salePrice: 35.95,
    discount: 60,
  },
  {
    id: 7,
    name: 'RELAXED FIT CHINOS',
    colors: [
      { name: 'Khaki', hex: '#C3B091', image: 'https://images.pexels.com/photos/4210863/pexels-photo-4210863.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Navy', hex: '#1E3A5F', image: 'https://images.pexels.com/photos/4210867/pexels-photo-4210867.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/4210855/pexels-photo-4210855.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    originalPrice: 99.95,
    salePrice: 39.95,
    discount: 60,
  },
  {
    id: 8,
    name: 'MERINO WOOL TURTLENECK',
    colors: [
      { name: 'Cream', hex: '#F5F5DC', image: 'https://images.pexels.com/photos/6764023/pexels-photo-6764023.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Black', hex: '#1A1A1A', image: 'https://images.pexels.com/photos/6764030/pexels-photo-6764030.jpeg?auto=compress&cs=tinysrgb&w=800' },
      { name: 'Burgundy', hex: '#722F37', image: 'https://images.pexels.com/photos/6764035/pexels-photo-6764035.jpeg?auto=compress&cs=tinysrgb&w=800' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    originalPrice: 129.95,
    salePrice: 51.95,
    discount: 60,
  },
];

function ProductCard({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <div className="group cursor-pointer">
      <div className="relative bg-[#E8E8E8] mb-4 overflow-hidden aspect-[3/4]">
        <div className="absolute top-3 left-3 bg-black text-white text-[10px] md:text-xs px-2 md:px-3 py-1 z-10">
          -{product.discount}%
        </div>

        <img
          src={product.colors[selectedColor].image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-medium tracking-wide text-black uppercase">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          {product.colors.map((color, index) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(index)}
              className={`w-4 h-4 rounded-full border-2 transition-all ${
                selectedColor === index
                  ? 'border-black scale-110'
                  : 'border-transparent hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`min-w-[32px] px-2 py-1 text-[10px] border transition-colors ${
                selectedSize === size
                  ? 'bg-black text-white border-black'
                  : 'bg-transparent text-gray-600 border-gray-300 hover:border-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[#E63946] font-semibold text-sm">
            ${product.salePrice.toFixed(2)}
          </span>
          <span className="text-[#8B8B8B] line-through text-xs">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="w-full px-4 md:px-6">
        <h2 className="text-brand text-3xl md:text-4xl lg:text-5xl mb-8 md:mb-12 text-center">
          WINTER SALE
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10 md:mt-12">
          <button className="bg-black text-white text-brand text-xs md:text-sm px-8 md:px-10 py-3 md:py-4 border border-black hover:bg-white hover:text-black transition-all duration-300">
            VIEW ALL SALE ITEMS
          </button>
        </div>
      </div>
    </section>
  );
}
