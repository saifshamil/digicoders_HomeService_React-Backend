import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTwitter,
} from "react-icons/fi";

const serviceLinks = [
  "Electrical Services",
  "Plumbing Services",
  "Home Repairs",
  "Cleaning Services",
  "AC Services",
  "Painting Services",
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "#careers" },
];
const supportLinks = ["Help Center", "FAQs", "Privacy Policy", "Terms of Service"];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 transition-colors dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div>
            <a href="/" className="inline-flex items-center gap-2">
              <img
                src="/homelogo.webp"
                alt=""
                className="h-11 w-11 rounded-xl bg-white object-contain p-1"
              />
              <span className="text-xl font-extrabold text-white">
                Sure<span className="text-blue-400">Fix</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Trusted professionals for repairs, maintenance, cleaning, and
              everyday home services. Book quickly and get the job done right.
            </p>

            <div className="mt-6 flex gap-3">
              {[
                { label: "Facebook", icon: FiFacebook },
                { label: "Instagram", icon: FiInstagram },
                { label: "Twitter", icon: FiTwitter },
                { label: "LinkedIn", icon: FiLinkedin },
              ].map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#social"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 text-slate-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-bold text-white">Our Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="transition hover:text-blue-400"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-white">Company</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="transition hover:text-blue-400">
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-bold text-white">Support</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a href="#support" className="transition hover:text-blue-400">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-white">Contact Us</h2>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href="tel:+15550001234"
                className="flex items-start gap-3 transition hover:text-blue-400"
              >
                <FiPhone className="mt-0.5 shrink-0 text-blue-400" />
                <span>+1 (555) 000-1234</span>
              </a>
              <a
                href="mailto:support@surefix.com"
                className="flex items-start gap-3 transition hover:text-blue-400"
              >
                <FiMail className="mt-0.5 shrink-0 text-blue-400" />
                <span>support@surefix.com</span>
              </a>
              <p className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-blue-400" />
                <span>123 Home Street, Your City, USA</span>
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm font-bold text-white">Need urgent help?</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Our support team is available 24/7.
              </p>
              <a
                href="tel:+15550001234"
                className="mt-3 inline-block text-sm font-bold text-blue-400"
              >
                Call now
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SureFix. All rights reserved.</p>
          <p>Made for better homes and happier customers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;