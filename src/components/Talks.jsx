import photo_mlinpl from "../assets/talk_mlinpl.png";
import photo_mlsss from "../assets/talk_mlsss.png";

export default function Talks() {
  const talks = [
    {
      title: "Fake It Till You Make It: Planning Chemical Syntheses for Drug Discovery",
      description: "Deep dive into our RetroChimera model for predicting chemical reactions.",
      conference: "ML in PL",
      link: "https://www.youtube.com/watch?v=hfULoWinFY4",
      thumbnail: photo_mlinpl,
    },
    {
      title: "Reaction Prediction and Retrosynthesis",
      description: "Introduction to the field of retrosynthesis as part of an ML Summer School in Kraków.",
      conference: "MLSS^S",
      link: "https://www.youtube.com/watch?v=aKPZXVx67rs",
      thumbnail: photo_mlsss,
    },
  ];

  return (
    <section id="talks" className="py-8 scroll-mt-24">
      <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-gray-700/50 shadow-xl">
        <h2 className="text-2xl font-bold mb-8 text-gray-100">
          Talks
        </h2>

        <div className="space-y-6">
          {talks.map((talk, index) => (
            <a
              key={index}
              href={talk.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-gradient-to-br from-gray-700/30 to-gray-800/30 p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:from-gray-700/50 hover:to-gray-800/50 cursor-pointer border border-gray-700/50 hover:border-purple-500/40"
            >
              <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
                <div className="aspect-video w-full md:w-48 flex-shrink-0 mb-4 md:mb-0">
                  <img
                    src={talk.thumbnail}
                    alt={`Thumbnail for ${talk.title}`}
                    className="w-full h-full rounded-lg object-cover ring-2 ring-gray-600 group-hover:ring-purple-500/50 transition-all duration-300"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-3 text-gray-100 group-hover:text-purple-300 transition-colors duration-300">
                    {talk.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{talk.description}</p>

                  <span className="inline-block px-4 py-2 text-sm font-semibold text-center bg-purple-500/20 rounded-full text-purple-300 border border-purple-500/30">
                    {talk.conference}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}