const features = [
  ['Clarity', 'Understand where things stand.'],
  ['Structure', 'Build a plan that fits your goals.'],
  ['Momentum', 'Turn good ideas into better actions.'],
];
export default function Features() {
  return (
    <section id="approach" className="p-6 md:p-12">
      <h2 className="text-2xl font-bold text-ink">Thoughtful strategy. Practical progress.</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {features.map(([title, copy]) => (
          <li key={title} className="bg-white border rounded-xl p-5">
            <h3 className="font-bold">{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
