import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiHome,
  FiShield,
  FiStar,
} from "react-icons/fi";
import CategoryCards from "./CategoryCards";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-50 via-white to-blue-50 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-100/50 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300">
            <FiStar className="fill-amber-400 text-amber-400" />
            Trusted by 10,000+ happy homeowners
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Expert Home Services,
            <span className="block text-blue-600">Right at Your Door.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
            Book trusted professionals for repairs, maintenance, and installations.
            Fast service, transparent pricing, and quality work—every time.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Book a Service
              <FiArrowRight aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-blue-400"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-600 lg:justify-start dark:text-slate-300">
            <span className="flex items-center gap-2">
              <FiCheckCircle className="text-green-500" aria-hidden="true" />
              Verified professionals
            </span>
            <span className="flex items-center gap-2">
              <FiShield className="text-green-500" aria-hidden="true" />
              Service guarantee
            </span>
            <span className="flex items-center gap-2">
              <FiClock className="text-green-500" aria-hidden="true" />
              Same-day booking
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute inset-8 -rotate-3 rounded-[2.5rem] bg-blue-600/10" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-5 shadow-2xl shadow-blue-100 sm:p-7 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30">
            <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-[1.75rem] bg-linear-to-br from-blue-600 to-blue-800 sm:h-72">
              <div className="absolute left-8 top-8 h-24 w-24 rounded-full border border-white/20" />
              <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full border border-white/20" />
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white/15 ring-8 ring-white/10">
                <FiHome className="h-16 w-16 text-white" aria-hidden="true" />
              </div>
            </div>

            <div className="relative -mt-8 mx-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Popular services
                  </p>
                  <p className="mt-1 font-bold text-slate-900 dark:text-white">What do you need?</p>
                </div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  Available today
                </span>
              </div>

              <a
                href="#services"
                className="block rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900"
              >
                View all 6 home services
              </a>
            </div>
          </div>

          <div className="absolute -left-4 top-10 hidden items-center gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex dark:bg-slate-800">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FiCheckCircle aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-slate-400">Booking status</p>
              <p className="text-sm font-bold text-slate-800 dark:text-white">Confirmed</p>
            </div>
          </div>
        </div>
      </div>

      <CategoryCards />
    </section>
  );
};

export default Hero;
