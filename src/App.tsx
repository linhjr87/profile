import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
// import Competitions from './components/Competitions'; // Hidden for now. Add it back to LINKS in Header.tsx too.
import Honors from './components/Honors';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-[5%] -top-[10%] h-[500px] w-[500px] rounded-full bg-blue-400/5 blur-[100px] dark:bg-blue-900/10" />
        <div className="absolute -left-[10%] bottom-[20%] h-[400px] w-[400px] rounded-full bg-purple-400/5 blur-[100px] dark:bg-purple-900/10" />
      </div>

      <Header />
      <main className="relative mx-auto max-w-3xl space-y-16 px-6 pb-16 pt-10 sm:space-y-20 sm:pt-16">
        <Hero />
        <Experience />
        <Projects />
        {/* <Competitions /> */}
        <Honors />
      </main>
      <Footer />
    </div>
  );
}

export default App;
