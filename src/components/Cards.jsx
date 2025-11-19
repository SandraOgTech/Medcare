function Cards() {
  const cards = [
    { name: "Assessments", time: "12", day: "+2 this week" },
    { name: "Last Check", time: "2 days ago", day: "Feeling better" },
    { name: "Health Score", time: "85%", day: "+5 this month" },
    { name: "Health Score", time: "85%", day: "Next on Saturday" },
  ];

  return (
    <>
      <section class="bg-gray-100 py-12 mt-5">
        <div class="max-w-6xl mx-auto px-4">
          <h2 class="text-3xl font-bold text-center text-gray-800 mb-10">
            Dashboard Overview
          </h2>

          <div class="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {cards.map((value, index) => (
              <div
                key={index}
                class="bg-white p-6 rounded-2xl shadow-md transform hover:scale-105 transition duration-300 animate-fade-in"
              >
                <h3 class="text-xl font-semibold text-blue-600 mb-2">
                  {value.name}
                </h3>
                <p className="text-3xl font-bold text-gray-800">{value.time}</p>
                <p class="text-gray-600">{value.day}</p>
              </div>
            ))}
            {/* <!-- Card 1 --> */}
          </div>
        </div>
      </section>
    </>
  );
}
export default Cards;
