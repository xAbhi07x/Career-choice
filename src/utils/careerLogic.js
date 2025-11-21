export const careers = [
  {
    name: "UX Designer",
    tags: ["creativity", "problem-solving", "building things", "collaboration"],
    desc: "Design user experiences for digital products",
  },
  {
    name: "Data Analyst",
    tags: ["problem-solving", "learning new things", "deep focus", "stability"],
    desc: "Find insights in data to guide decisions",
  },
  {
    name: "Product Manager",
    tags: ["leadership", "collaboration", "problem-solving", "variety"],
    desc: "Guide product strategy and work across teams",
  },
  {
    name: "Therapist/Counselor",
    tags: [
      "helping others",
      "deep focus",
      "independence",
      "learning new things",
    ],
    desc: "Support people through mental health challenges",
  },
  {
    name: "Software Developer",
    tags: ["building things", "problem-solving", "creativity", "deep focus"],
    desc: "Build applications and solve technical problems",
  },
  {
    name: "Teacher/Educator",
    tags: ["helping others", "creativity", "variety", "learning new things"],
    desc: "Shape minds and share knowledge",
  },
  {
    name: "Environmental Scientist",
    tags: [
      "nature/outdoors",
      "problem-solving",
      "learning new things",
      "helping others",
    ],
    desc: "Study and protect natural systems",
  },
  {
    name: "Entrepreneur",
    tags: [
      "independence",
      "building things",
      "creativity",
      "competition",
      "variety",
    ],
    desc: "Build your own business or venture",
  },
  {
    name: "Writer/Content Creator",
    tags: ["creativity", "independence", "deep focus", "building things"],
    desc: "Create written or multimedia content",
  },
  {
    name: "Nurse/Healthcare",
    tags: ["helping others", "variety", "collaboration", "stability"],
    desc: "Provide direct patient care and support",
  },
  {
    name: "Management Consultant",
    tags: [
      "problem-solving",
      "variety",
      "competition",
      "recognition",
      "learning new things",
    ],
    desc: "Advise organizations on strategy",
  },
  {
    name: "Nonprofit Program Manager",
    tags: ["helping others", "leadership", "collaboration", "building things"],
    desc: "Run programs that create social impact",
  },
];

export function getCareerMatches({
  energyLog = [],
  myWants = { self: [] },
  values = [],
} = {}) {
  const energizers = energyLog
    .filter((e) => e.energy === "energizes")
    .map((e) => e.activity.toLowerCase());
  const drainers = energyLog
    .filter((e) => e.energy === "drains")
    .map((e) => e.activity.toLowerCase());
  const selfWants = myWants.self.map((w) => w.toLowerCase());
  const vals = values.map((v) => v.toLowerCase());

  const scored = careers.map((c) => {
    let score = 0;
    vals.forEach((v) => {
      if (c.tags.includes(v)) score += 3;
    });
    selfWants.forEach((w) => {
      c.tags.forEach((t) => {
        if (w.includes(t) || t.includes(w)) score += 2;
      });
    });
    // small bonus if any energizer keywords match tags
    energizers.forEach((en) => {
      c.tags.forEach((t) => {
        if (en.includes(t) || t.includes(en)) score += 1;
      });
    });
    return { ...c, score };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 5);
}
