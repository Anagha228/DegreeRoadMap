"use client";
import { useState } from "react";

const dayColors = {
  blue: { card: "bg-blue-50 border-blue-300", title: "text-blue-800" },
  green: { card: "bg-green-50 border-green-300", title: "text-green-800" },
  yellow: { card: "bg-yellow-50 border-yellow-300", title: "text-yellow-800" },
  purple: { card: "bg-purple-50 border-purple-300", title: "text-purple-800" },
  pink: { card: "bg-pink-50 border-pink-300", title: "text-pink-800" }, // ← ADD THIS
} as const;

type ColorKey = keyof typeof dayColors;
/* ================= TYPES ================= */
type TenDayBlock = {
  title: string;
  color: ColorKey;
  items: string[];
  skills: string[];
};

/* ================= 10 DAY PLANS ================= */

const csTenDayPlan: TenDayBlock[] = [
  {
    title: "Days 1–2",
    color: "blue",
    items: [
      "Understand degree & career requirements",
      "Review programming basics",
      "Refresh math & logic fundamentals",
    ],
    skills: ["Programming fundamentals", "Logical thinking", "Academic planning"],
  },
  {
    title: "Days 3–4",
    color: "green",
    items: [
      "Data structures basics",
      "OOP concepts",
      "Practice coding problems",
    ],
    skills: ["Arrays & lists", "Classes & objects", "Problem solving"],
  },
  {
    title: "Days 5–6",
    color: "yellow",
    items: [
      "Intro to databases or data analysis",
      "Guided mini-project",
      "Work with real datasets",
    ],
    skills: ["SQL basics", "Data handling", "Project workflow"],
  },
  {
    title: "Days 7–8",
    color: "purple",
    items: [
      "Intro to Data Science / AI",
      "ML intuition",
      "Python tooling",
    ],
    skills: ["Model intuition", "Python", "Git"],
  },
  {
    title: "Days 9–10",
    color: "pink",
    items: ["Mini capstone", "Review weak areas", "Plan next steps"],
    skills: ["Integration", "Reflection", "Career direction"],
  },
];


const meTenDayPlan: TenDayBlock[] = [
  {
    title: "Days 1–2",
    color: "blue",
    items: [
      "Review calculus & physics fundamentals",
      "Understand mechanical engineering curriculum",
      "Engineering design basics",
    ],
    skills: ["Mathematical reasoning", "Physics foundations", "Design thinking"],
  },
  {
    title: "Days 3–4",
    color: "green",
    items: [
      "Statics & force analysis",
      "Free body diagrams",
      "Engineering mechanics intro",
    ],
    skills: ["Force systems", "Equilibrium", "Problem solving"],
  },
  {
    title: "Days 5–6",
    color: "yellow",
    items: [
      "Thermodynamics fundamentals",
      "Energy systems overview",
      "Heat transfer basics",
    ],
    skills: ["Energy analysis", "System thinking", "Applied physics"],
  },
  {
    title: "Days 7–8",
    color: "purple",
    items: [
      "Materials science intro",
      "Manufacturing processes",
      "Machine components overview",
    ],
    skills: ["Material properties", "Production systems", "Mechanical intuition"],
  },
  {
    title: "Days 9–10",
    color: "pink",
    items: [
      "Mini mechanical design challenge",
      "Review weak areas",
      "Plan specialization path",
    ],
    skills: ["Design integration", "Critical evaluation", "Career direction"],
  },
];

type YearPlan = {
  year: number;
  courses: string[];
  concepts: string[];
  color: ColorKey;
};



/* ================= COMPUTER SCIENCE ================= */

const csDegree: YearPlan[] = [
  {
    year: 1,
    color: "blue",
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
    color: "green",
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
    color: "yellow",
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
    color: "purple",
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

/* ================= MECHANICAL ENGINEERING ================= */

const meDegree: YearPlan[] = [
  {
    year: 1,
    color: "blue",
    courses: [
      "CHEM*1140 – General Chemistry I",
      "CIS*1500 – Introduction to Programming",
      "ENGG*1100 – Engineering and Design I",
      "MATH*1200 – Calculus I",
      "PHYS*1130 – Physics with Applications",
      "ENGG*1210 – Engineering Mechanics I",
      "ENGG*1500 – Engineering Analysis",
      "MATH*1210 – Calculus II",
      "PHYS*1010 – Electricity & Magnetism"
    ],
    concepts: [
      "Engineering foundations",
      "Mathematical modeling",
      "Physics applications"
    ]
  },
  {
    year: 2,
    color: "green",
    courses: [
      "ENGG*2100 – Engineering and Design II",
      "ENGG*2120 – Material Science",
      "ENGG*2160 – Engineering Mechanics II",
      "ENGG*2400 – Systems Analysis",
      "MATH*2270 – Differential Equations",
      "ENGG*2180 – Manufacturing Processes",
      "ENGG*2230 – Fluid Mechanics",
      "ENGG*2340 – Kinematics & Dynamics",
      "ENGG*2450 – Electric Circuits"
    ],
    concepts: [
      "Mechanics",
      "Materials behavior",
      "System modeling"
    ]
  },
  {
    year: 3,
    color: "yellow",
    courses: [
      "ENGG*3240 – Engineering Economics",
      "ENGG*3260 – Thermodynamics",
      "ENGG*3280 – Machine Design",
      "ENGG*3510 – Electromechanical Devices",
      "ENGG*3100 – Engineering and Design III",
      "ENGG*3370 – Applied Fluids & Thermodynamics",
      "ENGG*3410 – Control Theory",
      "ENGG*3430 – Heat & Mass Transfer"
    ],
    concepts: [
      "Thermo-fluid systems",
      "Mechanical design",
      "Control systems"
    ]
  },
  {
    year: 4,
    color: "purple",
    courses: [
      "ENGG*3140 – Mechanical Vibration",
      "ENGG*4160 – Mechanical Engineering Design IV",
      "ENGG*4000 – Design Proposal",
      "Mechanical Engineering Electives",
      "Design Electives",
      "Complementary Studies Electives"
    ],
    concepts: [
      "Advanced system dynamics",
      "Capstone engineering design",
      "Professional practice"
    ]
  }
];

/* ================= COMPONENT ================= */

export default function Home() {
  const [showPlan, setShowPlan] = useState(false);
  const [timeline, setTimeline] = useState<0 | 1>(1);
  const [degreeInput, setDegreeInput] = useState("");
  const [careerInput, setCareerInput] = useState("");

  const isMechanical = degreeInput.toLowerCase().includes("mechanical");
  const degreePlan = isMechanical ? meDegree : csDegree;
  const tenDayPlan = isMechanical ? meTenDayPlan : csTenDayPlan;
  return (
    <main className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Degree Roadmap Generator
      </h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-3xl space-y-5">
        <div>
          <label className="block font-semibold text-gray-800 mb-1">
            Degree Program
          </label>
          <input
            value={degreeInput}
            onChange={(e) => setDegreeInput(e.target.value)}
            className="w-full p-3 rounded-lg border bg-gray-50 text-gray-900"
            placeholder="e.g. Mechanical Engineering"
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-800 mb-1">
            Career Goal (optional)
          </label>
          <input
            value={careerInput}
            onChange={(e) => setCareerInput(e.target.value)}
            className="w-full p-3 rounded-lg border bg-gray-50 text-gray-900"
            placeholder="e.g. Robotics Engineer"
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-800 mb-2">
            Timeline
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={1}
            value={timeline}
            onChange={(e) => setTimeline(Number(e.target.value) as 0 | 1)}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-sm font-semibold text-gray-600">
            <span>10 days</span>
            <span>4 years</span>
          </div>
        </div>

        <button
          onClick={() => setShowPlan(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          Generate Roadmap
        </button>
      </div>

      {showPlan && timeline === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {degreePlan.map((year) => (
            <div
              key={year.year}
              className={`p-6 rounded-xl border ${dayColors[year.color].card}`}
            >
              <h2 className={`text-2xl font-bold mb-4 text-center ${dayColors[year.color].title}`}>
                Year {year.year}
              </h2>

              <div className="space-y-2 mb-6">
                {year.courses.map((course) => (
                  <div
                    key={course}
                    className="p-3 bg-white border rounded text-sm text-gray-900"
                  >
                    {course}
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-bold uppercase text-gray-700 mb-1">
                Concepts / Skills
              </h3>

              <ul className="list-disc list-inside text-sm text-gray-800">
                {year.concepts.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {showPlan && timeline === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">
          {tenDayPlan.map((block) => (
            <div
              key={block.title}
              className={`p-6 rounded-xl border ${dayColors[block.color].card}`}
            >
              <h2
                className={`text-2xl font-bold mb-4 text-center ${dayColors[block.color].title}`}
              >
                {block.title}
              </h2>

              <div className="space-y-2 mb-6">
                {block.items.map((item) => (
                  <div
                    key={item}
                    className="p-3 bg-white border rounded text-sm text-gray-900"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-bold uppercase text-gray-700 mb-1">
                Concepts / Skills
              </h3>

              <ul className="list-disc list-inside text-sm text-gray-800">
                {block.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

    </main>
  );
}
