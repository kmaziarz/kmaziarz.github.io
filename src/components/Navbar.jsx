export default function Navbar() {
  return (
    <nav className="px-4 mt-8">
      <ul className="flex flex-wrap gap-2 md:gap-4 text-base md:text-lg justify-center border-t border-gray-700/50 pt-6">
        <li>
          <a href="#about" className="px-4 py-2 rounded-lg bg-gray-800/50 hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300 inline-block border border-transparent hover:border-blue-500/30">
            About
          </a>
        </li>
        <li>
          <a href="#talks" className="px-4 py-2 rounded-lg bg-gray-800/50 hover:bg-purple-500/20 hover:text-purple-400 transition-all duration-300 inline-block border border-transparent hover:border-purple-500/30">
            Talks
          </a>
        </li>
        <li>
          <a href="#publications" className="px-4 py-2 rounded-lg bg-gray-800/50 hover:bg-green-500/20 hover:text-green-400 transition-all duration-300 inline-block border border-transparent hover:border-green-500/30">
            Publications
          </a>
        </li>
        <li>
          <a href="#contact" className="px-4 py-2 rounded-lg bg-gray-800/50 hover:bg-pink-500/20 hover:text-pink-400 transition-all duration-300 inline-block border border-transparent hover:border-pink-500/30">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
