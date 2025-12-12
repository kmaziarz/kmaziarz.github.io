import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Publications from './components/Publications';
import Talks from './components/Talks';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen font-sans text-white bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      <header className="px-4 pt-8 max-w-6xl mx-auto">
        <Hero />
        <Navbar />
      </header>

      <main className="px-4 max-w-6xl mx-auto space-y-20 pb-12">
        <About />
        <Talks />
        <Publications />
        <Contact />
        <footer className="mt-16 py-8 text-sm text-gray-500 border-t border-gray-800">
          <div className="text-center">
            &copy; {new Date().getFullYear()} Vibe coded with Copilot by yours truly
          </div>
        </footer>
      </main>
    </div>
  );
}
