import {
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
  FiShield,
  FiStar,
  FiTool,
  FiUsers,
} from "react-icons/fi";
import Header from "../components/Header";
import Footer from "./Footer";

const values = [
  {
    title: "Trusted Professionals",
    description:
      "Every service provider is carefully verified for skill, reliability, and professionalism.",
    icon: FiShield,
  },
  {
    title: "Customer First",
    description:
      "We make every booking simple, transparent, and focused on your complete satisfaction.",
    icon: FiHeart,
  },
  {
    title: "Quality Work",
    description:
      "We set high standards and stand behind every service completed through SureFix.",
    icon: FiStar,
  },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Verified Experts" },
  { value: "25K+", label: "Services Completed" },
  { value: "4.9/5", label: "Average Rating" },
];

const About = ({ isDark, setIsDark }) => {
  return (
    <div className="min-h-screen bg-white transition-colors dark:bg-slate-950">
      <Header isDark={isDark} setIsDark={setIsDark} />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-28 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/20" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-900/20" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              About SureFix
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Making Home Services
              <span className="block text-blue-600">Simple, Safe, and Reliable.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              SureFix connects homeowners with trusted local professionals,
              delivering dependable help for every repair, maintenance task,
              and home improvement project.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <div className="absolute -inset-4 -rotate-2 rounded-[2.5rem] bg-blue-100 dark:bg-blue-950" />
              <div className="relative flex min-h-96 items-center justify-center overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-blue-600 to-blue-900 p-10">
                <div className="absolute left-8 top-8 h-24 w-24 rounded-full border border-white/20" />
                <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full border border-white/20" />
                <div className="relative text-center text-white">
                  <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/15 ring-8 ring-white/10">
                    <FiTool className="h-12 w-12" />
                  </span>
                  <p className="mt-6 text-2xl font-black">Built around your home</p>
                  <p className="mt-2 text-blue-100">One trusted platform. Every service.</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Our Story
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Better service starts with better connections.
              </h2>
              <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300">
                Finding reliable help for your home should not be stressful.
                SureFix was created to remove uncertainty from home services by
                connecting customers with skilled professionals through a
                transparent and easy-to-use platform.
              </p>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                From small repairs to major maintenance, we help homeowners
                save time, compare trusted options, and feel confident in every
                booking.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  "Verified and experienced professionals",
                  "Clear pricing with no surprises",
                  "Simple booking and responsive support",
                ].map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-3 font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <FiCheckCircle className="shrink-0 text-green-500" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-24 dark:bg-slate-900">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Why Choose Us
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Our values guide every service
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {values.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 rounded-3xl bg-blue-600 p-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:p-12">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-black sm:text-4xl">{value}</p>
                <p className="mt-2 text-sm font-semibold text-blue-100">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl shadow-slate-100 sm:p-10 lg:flex-row lg:text-left dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
            <div className="flex items-center gap-4">
              <span className="hidden h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600 sm:flex dark:bg-blue-950 dark:text-blue-300">
                <FiUsers className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Ready to get your home taken care of?
                </h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Find the right professional and book your service today.
                </p>
              </div>
            </div>
            <a
              href="/#services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Explore Services
              <FiArrowRight />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;