import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "./Footer";

const Home = ({ isDark, setIsDark }) => {
  return (
    <div className="min-h-screen bg-slate-50 transition-colors dark:bg-slate-950">
      <Header isDark={isDark} setIsDark={setIsDark} />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  )
}

export default Home
