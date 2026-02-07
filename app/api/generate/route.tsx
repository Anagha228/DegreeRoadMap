"use client";
import { useState } from "react";

type YearPlan = {
  year: number;
  courses: string[];
  concepts: string[];
};

const dayColors = {
  blue: {
    card: "bg-blue-50 border-blue-300",
    title: "text-blue-700",
  },
  green: {
    card: "bg-green-50 border-green-300",
    title: "text-green-700",
  },
  yellow: {
    card: "bg-yellow-50 border-yellow-300",
    title: "text-yellow-700",
  },
  purple: {
    card: "bg-purple-50 border-purple-300",
    title: "text-purple-700",
  },
  pink: {
    card: "bg-pink-50 border-pink-300",
    title: "text-pink-700",
  },
} as const;

type ColorKey = keyof typeof dayColors;
const tenDayPlan: {
  title: string;
  color: ColorKey;
  items: string[];
  skills: string[];
}[] = [
  {
    title: "Days 1–2",
    color: "blue",
    items: [
      "Understand degree & career requirements",
      "Review programming basics",
      "Refresh math & logic fundamentals",
    ],
    skills: [
      "Programming fundamentals",
      "Logical thinking",
      "Academic planning",
    ],
  },
  {
    title: "Days 3–4",
    color: "green",
    items: [
      "Data structures basics",
      "OOP concepts",
      "Practice coding problems",
    ],
    skills: [
      "Arrays & lists",
      "Classes & objects",
      "Problem solving",
    ],
  },
  {
    title: "Days 5–6",
    color: "yellow",
    items: [
      "Intro to databases or data analysis",
      "Guided mini-project",
      "Work with real datasets",
    ],
    skills: [
      "SQL basics",
      "Data handling",
      "Project workflow",
    ],
  },
  {
    title: "Days 7–8",
    color: "purple",
    items: [
      "Intro to Data Science / AI",
      "ML intuition",
      "Python tooling",
    ],
    skills: [
      "Model intuition",
      "Python",
      "Git",
    ],
  },
  {
    title: "Days 9–10",
    color: "pink",
    items: [
      "Mini capstone",
      "Review weak areas",
      "Plan next steps",
    ],
    skills: [
      "Integration",
      "Reflection",
      "Career direction",
    ],
  },
];

const degreePlan: YearPlan[] = [
  {
    year: 1,
    courses: [
      "CIS*1300 – Programming",
      "CIS*1910 – Discrete Structures I",
      "MATH*1200 – Calculus I",
      "CIS*2500 – Intermediate Programming",
      "MATH*1160 – Linear Algebra I"
    ],
    concepts: [
      "Programming fundamentals",
      "Mathematical reasoning",
      "Logical thinking"
    ]
  },
  {
    year: 2,
    courses: [
      "CIS*2430 – Object-Oriented Programming",
      "CIS*2520 – Data Structures",
      "CIS*2750 – Software Systems",
      "CIS*3110 – Operating Systems",
      "CIS*3490 – Algorithms"
    ],
    concepts: [
      "Algorithms",
      "OOP design",
      "Systems fundamentals"
    ]
  },
  {
    year: 3,
    courses: [
      "CIS*3150 – Theory of Computation",
      "CIS*3750 – Systems Analysis",
      "CIS*3530 – Databases",
      "STAT*2050 – Statistics II"
    ],
    concepts: [
      "Formal computation",
      "Database systems",
      "Statistical reasoning"
    ]
  },
  {
    year: 4,
    courses: [
      "CIS*4020 – Data Science",
      "CIS*4780 – Computational Intelligence",
      "CIS*4650 – Compilers",
      "CIS*4720 – Image Processing"
    ],
    concepts: [
      "Machine learning",
      "Advanced analytics",
      "Capstone-level projects"
    ]
  }
];

const yearColors = [
  "bg-blue-50 border-blue-300",
  "bg-green-50 border-green-300",
  "bg-yellow-50 border-yellow-300",
  "bg-purple-50 border-purple-300"
];


export default function Home() {
  const [showPlan, setShowPlan] = useState(false);
  const [timeline, setTimeline] = useState<0 | 1>(1);

  return (
    <main className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Roadmap Generator
      </h1>

      {/* INPUT PANEL */}
      <div className="bg-white p-6 rounded-xl shadow max-w-3xl space-y-4">
        <input
          placeholder="Degree Program (e.g. BSc Computer Science)"
          className="w-full p-3 rounded-lg border bg-gray-50"
        />

        <input
          placeholder="Career Goal (e.g. Data Scientist)"
          className="w-full p-3 rounded-lg border bg-gray-50"
        />

        <div>
          <label className="font-semibold text-gray-700">
            Timeline
          </label>

          <input
            type="range"
            min={0}
            max={1}
            step={1}
            value={timeline}
            onChange={(e) =>
              setTimeline(Number(e.target.value) as 0 | 1)
            }
            className="w-full mt-2 accent-blue-600"
          />

          <div className="flex justify-between text-sm text-gray-600 font-semibold">
            <span>10-day sprint</span>
            <span>4-year degree</span>
          </div>
        </div>

        <button
          onClick={() => setShowPlan(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          Generate Roadmap
        </button>
      </div>

      {/* 10-DAY ROADMAP */}
      {showPlan && timeline === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {tenDayPlan.map((block) => (
            <div
              key={block.title}
              className={`rounded-xl p-6 border flex flex-col ${dayColors[block.color].card}`}
            >
              <h2 className={`text-2xl font-bold mb-4 text-center ${dayColors[block.color].title}`}>
                {block.title}
              </h2>

              <div className="space-y-3 mb-6">
                {block.items.map((item) => (
                  <div
                    key={item}
                    className="p-2 bg-white border rounded text-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">
                  CONCEPTS / SKILLS
                </h3>
                <ul className="text-sm text-gray-700 list-disc ml-4">
                  {block.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4-YEAR ROADMAP */}
      {showPlan && timeline === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">
          {degreePlan.map((year, i) => (
            <div
              key={year.year}
              className={`p-6 rounded-xl border ${yearColors[i]}`}
            >
              <h2 className="text-2xl font-bold mb-4 text-center">
                Year {year.year}
              </h2>

              <div className="space-y-2 mb-4">
                {year.courses.map(course => (
                  <div
                    key={course}
                    className="p-2 bg-white border rounded text-sm"
                  >
                    {course}
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-bold uppercase text-gray-600 mb-1">
                Concepts / Skills
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-700">
                {year.concepts.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
