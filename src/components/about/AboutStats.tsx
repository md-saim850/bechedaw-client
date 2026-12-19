
const stats = [
  { value: "100%", label: "Community Focused" },
  { value: "24/7", label: "Online Access" },
  { value: "Easy", label: "Buying Experience" },
  { value: "Simple", label: "Selling Process" },
];

export function AboutStats() {
  return (
    <section className="bg-[#F0F8F1] py-16">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <h3 className="text-3xl font-extrabold text-green-600 md:text-4xl">
              {stat.value}
            </h3>

            <p className="mt-2 text-sm font-medium text-gray-600">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
