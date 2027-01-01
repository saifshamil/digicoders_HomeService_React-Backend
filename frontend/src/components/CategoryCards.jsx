import {
  FiDroplet,
  FiEdit3,
  FiSun,
  FiTool,
  FiWind,
  FiZap,
} from "react-icons/fi";

const categories = [
  {
    title: "Electrical",
    description: "Wiring, fixtures, and power repairs",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
    icon: FiZap,
    iconStyle: "bg-amber-100 text-amber-600",
  },
  {
    title: "Plumbing",
    description: "Leaks, pipes, taps, and drainage",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
    icon: FiDroplet,
    iconStyle: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Home Repairs",
    description: "Furniture, doors, and general fixes",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80",
    icon: FiTool,
    iconStyle: "bg-blue-100 text-blue-600",
  },
  {
    title: "Cleaning",
    description: "Deep cleaning and home upkeep",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
    icon: FiSun,
    iconStyle: "bg-violet-100 text-violet-600",
  },
  {
    title: "AC Services",
    description: "Installation, repair, and maintenance",
    image: "/ac-services.jpg",
    icon: FiWind,
    iconStyle: "bg-sky-100 text-sky-600",
  },
  {
    title: "Painting",
    description: "Interior and exterior painting",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80",
    icon: FiEdit3,
    iconStyle: "bg-rose-100 text-rose-600",
  },
];

const CategoryCards = () => {
  return (
    <section id="services" className="bg-white px-4 py-16 transition-colors sm:px-6 lg:px-8 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
            Our Services
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything Your Home Needs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
            Choose from our most popular home services and book a trusted
            professional in minutes.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ title, description, image, icon: Icon, iconStyle }) => (
            <a
              key={title}
              href="#book"
              className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/60 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-800 dark:hover:shadow-black/30"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-700">
                <img
                  src={image}
                  alt={`${title} service`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/25 to-transparent" />
              </div>

              <div className="p-6">
                <span
                  className={`relative -mt-10 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white shadow-md ${iconStyle} dark:border-slate-800`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600">
                  Book service
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;