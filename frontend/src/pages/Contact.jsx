import { useState } from "react";
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
  FiUser,
} from "react-icons/fi";
import Header from "../components/Header";
import Footer from "./Footer";

const contactOptions = [
  {
    title: "Call Us",
    detail: "+1 (555) 000-1234",
    description: "Available 24 hours for urgent support",
    href: "tel:+15550001234",
    icon: FiPhone,
  },
  {
    title: "Email Us",
    detail: "support@surefix.com",
    description: "We usually reply within one business day",
    href: "mailto:support@surefix.com",
    icon: FiMail,
  },
  {
    title: "Visit Us",
    detail: "123 Home Street",
    description: "Your City, USA",
    href: "#location",
    icon: FiMapPin,
  },
];

const Contact = ({ isDark, setIsDark }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-white transition-colors dark:bg-slate-950">
      <Header isDark={isDark} setIsDark={setIsDark} />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 py-20 sm:px-6 lg:px-8 lg:py-24 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/20" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-900/20" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Contact Us
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              We&apos;re Here to
              <span className="block text-blue-600">Help You.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Have a question about a service or booking? Send us a message and
              our friendly support team will get back to you.
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-3">
              {contactOptions.map(
                ({ title, detail, description, href, icon: Icon }) => (
                  <a
                    key={title}
                    href={href}
                    className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-800"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                      {title}
                    </h2>
                    <p className="mt-2 font-bold text-blue-600 dark:text-blue-400">
                      {detail}
                    </p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      {description}
                    </p>
                  </a>
                ),
              )}
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Send a Message
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  Tell us how we can help
                </h2>
                <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
                  Complete the form and a SureFix support specialist will contact
                  you as soon as possible.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400">
                      <FiClock />
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        Support Hours
                      </p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Monday–Sunday, 24/7
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
                      <FiMessageSquare />
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        Quick Responses
                      </p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Most questions answered within 24 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100 sm:p-8 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/20">
                {isSubmitted && (
                  <p
                    role="status"
                    className="mb-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-300"
                  >
                    <FiCheckCircle />
                    Your message has been sent successfully.
                  </p>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <FiUser
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <FiMail
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="How can we help?"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-950"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:w-auto"
                  >
                    <FiSend />
                    Send Message
                    <FiArrowRight />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;