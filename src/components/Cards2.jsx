import React from "react";

function Cards2() {
  const cards2 = [
    {
      name: "Recent Assessments",
      symptom: "Cough, Fatigue",
      duration: "2 days",
      remedy: "Rest, stay hydrated, and monitor symptoms",
      visit: "Time for a follow-up check",
      link: "Start Quick Recheck",
    },
    {
      name: "Reminders",
      visit: "Upcoming Consultation",
      remedy: "Take medications as instructed",
      link: "View Details",
    },
    // You can add more items here — the UI will still show only the first 2 cards
  ];

  return (
    <section className="bg-gray-100 py-12 mt-5">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Dashboard Overview
        </h2>

        {/* Grid always shows 2 cards side-by-side on small screens and up */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2">
          {cards2.slice(0, 2).map((card, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md transform hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-blue-600 mb-2">
                {card.name}
              </h3>

              {card.symptom && (
                <p className="text-gray-700">
                  <strong>Symptoms:</strong> {card.symptom}
                </p>
              )}

              {card.duration && (
                <p className="text-gray-700">
                  <strong>Duration:</strong> {card.duration}
                </p>
              )}

              {card.name === "Recent Assessments" && (
                <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-full">
                  Low Risk
                </button>
              )}
              {card.remedy && (
                <p className="text-gray-700 mt-2">{card.remedy}</p>
              )}

              {card.visit && (
                <p className="text-gray-600 mt-2">
                  <em>{card.visit}</em>
                </p>
              )}

              {card.link && (
                <button className="mt-4 inline-block px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                  {card.link}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Cards2;
