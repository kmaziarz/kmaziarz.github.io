import photo from "../assets/photo.jpg";

export default function Hero() {
  return (
    <div className="px-6 py-12 flex flex-col md:flex-row items-center md:items-start gap-8 bg-gradient-to-r from-gray-800/50 to-transparent rounded-2xl backdrop-blur-sm">
      <img
        src={photo}
        alt="Krzysztof Maziarz"
        className="w-32 h-32 rounded-full object-cover shadow-2xl ring-4 ring-blue-500/20 transition-transform duration-300 hover:scale-105"
      />
      <div className="text-center md:text-left flex-1">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Krzysztof Maziarz
        </h1>
        <p className="text-xl text-gray-300 mb-2">
          Principal Researcher&nbsp;@ <span className="inline-block">Microsoft&nbsp;Research</span> <span className="inline-block">AI&nbsp;for&nbsp;Science</span>
        </p>
        <p className="text-lg text-gray-400 italic">I teach machines to do science</p>
      </div>
    </div>
  );
}
