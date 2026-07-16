import Link from "next/link";
import {
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="mt-24 border-t border-zinc-200 bg-zinc-200">
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">

          {/* Brand */}
          <div className="space-y-5">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Nom
              <span className="text-theme">Nom</span>
            </h2>

            <p className="max-w-sm text-base leading-7 text-zinc-500">
              Delicious food delivered to your doorstep. Fast, reliable,
              and always fresh.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Company
            </h3>

            <ul className="space-y-3 text-zinc-500">
              <li>
                <Link href="/">About</Link>
              </li>

              <li>
                <Link href="/">Careers</Link>
              </li>

              <li>
                <Link href="/">Blog</Link>
              </li>

              <li>
                <Link href="/">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Services
            </h3>

            <ul className="space-y-3 text-zinc-500">
              <li>
                <Link href="/">Restaurants</Link>
              </li>

              <li>
                <Link href="/">Delivery</Link>
              </li>

              <li>
                <Link href="/">Offers</Link>
              </li>

              <li>
                <Link href="/">Become a Partner</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-lg font-semibold">
              Support
            </h3>

            <ul className="space-y-3 text-zinc-500">
              <li>
                <Link href="/">Help Center</Link>
              </li>

              <li>
                <Link href="/">Privacy Policy</Link>
              </li>

              <li>
                <Link href="/">Terms & Conditions</Link>
              </li>

              <li>
                <Link href="/">FAQs</Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}

        <hr className="my-12 border-dashed border-zinc-300" />

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="text-sm text-zinc-500">
            © 2025 NomNom. All rights reserved.
          </p>

          <div className="flex items-center gap-5">

            <Link
              href="https://instagram.com"
              target="_blank"
              className="transition hover:text-theme"
            >
              <FaInstagram size={22} />
            </Link>

            <Link
              href="https://twitter.com"
              target="_blank"
              className="transition hover:text-theme"
            >
              <FaXTwitter size={22} />
            </Link>

            <Link
              href="https://youtube.com"
              target="_blank"
              className="transition hover:text-theme"
            >
              <FaYoutube size={22} />
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;