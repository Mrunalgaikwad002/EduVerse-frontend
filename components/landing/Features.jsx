export default function Features() {
  const cards = [
    {
      title: 'Real-time tracking',
      desc: 'Follow your course roadmap and see live progress as you learn.',
    },
    {
      title: 'Secure payments',
      desc: 'Purchase premium courses safely with trusted providers.',
    },
    {
      title: 'Fast matching',
      desc: 'Quickly find the right course with smart search and filters.',
    },
    {
      title: 'Reliable support',
      desc: 'In-app help and quick resolutions for a smooth experience.',
    },
    {
      title: 'Learner safety',
      desc: 'Verified instructors, reviews, and transparent guidelines.',
    },
    {
      title: 'Low wait times',
      desc: 'Optimized delivery—access content instantly and resume anytime.',
    },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-gray-900">Why choose EduVerse</h2>
        <p className="text-gray-600 mt-2">Modern, safe, and fast — everything you need to learn with confidence.</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <div key={c.title} className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="h-28 w-full mb-4 grid place-items-center">
                <div className="h-24 w-32 rounded-xl bg-gradient-to-tr from-brand-500 to-accent-500 opacity-90" />
              </div>
              <h3 className="font-semibold text-gray-900 text-xl md:text-2xl">{c.title}</h3>
              <p className="mt-2 text-base text-gray-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


