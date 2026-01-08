import { Facebook, Instagram, Twitter } from 'lucide-react';

const footerLinks = {
  shop: {
    title: 'SHOP',
    links: ['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Footwear', 'Season Highlights'],
  },
  realBig: {
    title: 'REAL BIG',
    links: ['About Us', 'Membership', 'Careers', 'Stores', 'Press'],
  },
  help: {
    title: 'GET HELP',
    links: ['FAQ', 'Shipping', 'Returns', 'Payment Options', 'Privacy Policy', 'Terms & Conditions'],
  },
};

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="w-full px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-brand text-sm mb-6">
              {footerLinks.shop.title}
            </h3>
            <ul className="space-y-3">
              {footerLinks.shop.links.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-[#8B8B8B] text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-brand text-sm mb-6">
              {footerLinks.realBig.title}
            </h3>
            <ul className="space-y-3">
              {footerLinks.realBig.links.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-[#8B8B8B] text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-brand text-sm mb-6">
              {footerLinks.help.title}
            </h3>
            <ul className="space-y-3">
              {footerLinks.help.links.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-[#8B8B8B] text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-brand text-sm mb-6">
              SOCIAL
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-[#8B8B8B] hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-[#8B8B8B] hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-[#8B8B8B] hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-8">
              <select className="bg-transparent border border-white/20 text-white text-sm px-4 py-2 focus:outline-none focus:border-white/40">
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[#8B8B8B] text-xs">
          <p>© 2026 REAL BIG. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
