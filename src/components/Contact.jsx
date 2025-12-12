export default function Contact() {
  return (
    <section id="contact" className="py-8 scroll-mt-24">
      <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-gray-700/50 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-100">Contact</h2>
        <p className="text-gray-300 leading-relaxed">
          Easiest way of reaching me is at{' '}
          <span className="text-blue-400 font-semibold bg-gray-700/50 px-2 py-1 rounded">
            [firstname].s.[lastname]@gmail.com
          </span>
          .
        </p>
        <p className="text-gray-400 mt-4">
          I would not recommend doing so via LinkedIn; I get a lot of messages there and don't check them too often.
        </p>
      </div>
    </section>
  );
}
