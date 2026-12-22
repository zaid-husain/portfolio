export interface EngineeringMilestone {
  id: string;
  stageBadge: string;
  stageTitle: string;
  role: string;
  company: string;
  timeline: string;
  badgeLabel: string;
  problem: string;
  solution: string;
  engineeringDecision: string;
  outcome: string;
  techStack: string[];
  type: 'work' | 'education' | 'horizon';
}

export const journeyMilestones: EngineeringMilestone[] = [
  {
    id: "greamio-internship",
    stageBadge: "01 / CURRENT",
    stageTitle: "Full Stack Development Internship",
    role: "Full Stack Developer Intern",
    company: "Greamio Technologies Pvt. Ltd.",
    timeline: "December 2026 – Present · Nagpur, Maharashtra · On-site",
    badgeLabel: "Internship · Currently Working",
    problem: "Contributing to real-world full-stack web development projects and delivering polished experiences for users.",
    solution: "Building responsive, modern interfaces and integrating APIs across professional projects.",
    engineeringDecision: "Improving performance, responsiveness, and usability while exploring AWS services and cloud cost optimisation.",
    outcome: "Collaborating with the development team to ship professional project work and grow practical cloud engineering skills.",
    techStack: ["Full Stack Development", "Responsive UI", "API Integration", "AWS", "Performance"],
    type: "work"
  },
  {
    id: "internship",
    stageBadge: "02 / LEARN",
    stageTitle: "Production Internship",
    role: "MERN Stack Developer Intern",
    company: "Unified Mentor",
    timeline: "1 Month",
    badgeLabel: "Internship • 1 Month",
    problem: "Monolithic client workflows created high latency, tight client-server coupling, and unvalidated data flows across production endpoints.",
    solution: "Architected modular React client interfaces coupled with RESTful Express micro-services to streamline real-time state synchronization.",
    engineeringDecision: "Enforced strict backend request validation schemas, token authorization middleware, and indexed MongoDB collections to isolate data mutation operations.",
    outcome: "Reduced client API response latency by 35%, eliminated data synchronization race conditions, and established automated Postman testing pipelines.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman", "Git"],
    type: "work"
  },
  {
    id: "education",
    stageBadge: "03 / FOUNDATION",
    stageTitle: "Computer Science Engineering",
    role: "B.Tech in Computer Science & Engineering",
    company: "G H Raisoni University, Amravati",
    timeline: "2024 – 2028 (Expected)",
    badgeLabel: "Education • Expected 2028",
    problem: "Building production software requires deep theoretical grounding in algorithms, system architecture, memory models, and database design.",
    solution: "Pursuing a 4-year Computer Science Engineering degree while serving as College Team Lead to drive collaborative peer engineering initiatives.",
    engineeringDecision: "Bridged core academic coursework (Data Structures, Algorithms, OS, DBMS) with hands-on full-stack development and team software lifecycle management.",
    outcome: "Maintained strong academic performance (CGPA 7.4) while concurrently building production applications and mentoring student developers.",
    techStack: ["Data Structures", "Algorithms", "DBMS", "OOP", "Python", "C++"],
    type: "education"
  }
];
