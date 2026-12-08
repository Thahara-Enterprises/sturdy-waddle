import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-gray-300 mt-16">
      <div className="container mx-auto px-6 xl:px-0 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg font-serif mb-3">
              🍽️ Homemade with Love
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Freshly made food delivered to your door in Chennai.
              No preservatives. No shortcuts. Just home cooking.
            </p>
            {/* WhatsApp */}
            <a
              href="https://wa.me/919600052742"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm text-green-400 hover:text-green-300 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.526 5.845L0 24l6.335-1.502A11.956 11.956 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.371l-.36-.214-3.727.883.936-3.618-.235-.372A9.818 9.818 0 1 1 12 21.818z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Halwa Corner", href: "/halwa-corner" },
                { label: "Party Orders", href: "/party-order" },
                { label: "Today's Hot Meal", href: "/todays-menu-update" },
                { label: "Meal Subscription", href: "/meal-subscription" },
                { label: "Become a Chef", href: "/become-a-chef" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Delivery Info
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-2">
                <span>🍽️</span>
                <span>Fresh cooked: Mandaveli, Alwarpet, Santhome & nearby areas</span>
              </li>
              <li className="flex gap-2">
                <span>📦</span>
                <span>Spices & health mix: All Tamil Nadu</span>
              </li>
              <li className="flex gap-2">
                <span>⏰</span>
                <span>Order 2 days in advance for fresh cooked items</span>
              </li>
              <li className="flex gap-2">
                <span>🚚</span>
                <span>Dry goods delivered within 8 days</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Homemade with Love. All rights reserved.</p>
          <p>Made with ❤️ in Mylapore, Chennai</p>
        </div>
      </div>
    </footer>
  );
}