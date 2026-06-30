import { Project, Experience, Skill, Testimonial } from './types';

// Sophisticated corporate headshot for Eléonore Haut-Rhin, Strategic Human Capital Leader
export const portraitImage = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800";

export const projects: Project[] = [
  {
    id: "cultural-integration",
    name: "Cultural Integration & M&A Synergy",
    category: "Strategic Org Design",
    image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&q=80&w=800",
    description: "Designed and executed a post-merger cultural alignment and operating model design for a 4,500-person international entity, realizing $40M in operational synergy.",
    tags: ["Change Management", "M&A Integration", "Org Architecture", "Executive Coaching", "Culture Co-creation"],
    challenge: "A major cross-border tech acquisition was threatened by high talent attrition (upwards of 28%) and deeply conflicting organizational cultures between the acquired agile startup and the legacy enterprise. Operational alignment was stalled, risking shareholder value.",
    solution: "Engineered a comprehensive, high-touch integration blueprint centering on transparent job architectures, executive feedback loops, and empathetic cultural values co-creation. Established a modern 'Cultural Ambassador' network and unified core compensation bands globally.",
    results: [
      "Reduced key-talent attrition from 28% to an industry-leading 4.2% within the first 12 months.",
      "Accelerated time-to-productivity for newly integrated product divisions by 35% through streamlined decision-making trees.",
      "Secured a 92% employee sentiment index during the final M&A assessment phase, far exceeding targets."
    ],
    year: "2023",
    link: "#"
  },
  {
    id: "talent-acquisition-transformation",
    name: "Global Talent Acquisition Overhaul",
    category: "Talent Strategy",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800",
    description: "Reimagined the global talent acquisition strategy for a hyper-growth enterprise, integrating predictive hiring models and modern employer branding.",
    tags: ["Talent Sourcing", "Strategic Branding", "Predictive Analytics", "DE&I Strategy", "Global Scaling"],
    challenge: "Traditional recruitment channels were highly manual, slow (time-to-hire averaged 65 days), and yielded a low conversion rate for elite executive and high-tech capabilities, limiting quarterly expansion goals.",
    solution: "Overhauled the hiring pipeline by introducing AI-supported talent matching, optimizing passive candidate engagement through targeted executive roundtables, and launching a high-end employer brand highlighting intellectual growth and corporate stewardship.",
    results: [
      "Slashed average executive time-to-hire by 46% (from 65 days down to 35 days).",
      "Boosted qualified candidate conversion by 2.4x while saving $1.8M in external agency recruitment fees.",
      "Achieved a 40% increase in diverse representation across the senior leadership ranks."
    ],
    year: "2022",
    link: "#"
  },
  {
    id: "leadership-development",
    name: "High-Potential Leadership Succession Matrix",
    category: "Talent Development",
    image: "https://images.unsplash.com/photo-1552581230-c01bc0d48403?auto=format&fit=crop&q=80&w=800",
    description: "Designed a premier leadership development and succession framework for top-tier executive cohorts, securing operational continuity and scaling capabilities.",
    tags: ["Leadership Mentorship", "Succession Planning", "Executive Competency", "Retention Strategy"],
    challenge: "A lack of structured succession pathways for critical business-unit lead roles resulted in recruitment friction and business vulnerability when key executives transitioned.",
    solution: "Designed a proprietary 'Leader-as-Coach' mentorship academy and executive succession board. Partnered with global business heads to map competencies, build individual development pathways, and run bi-annual talent calibrations.",
    results: [
      "Elevated internal progression rates for VP and Director levels by 62%, minimizing business disruption.",
      "Secured a 98% retention rate among targeted 'High-Potential' executives over a 3-year observation window.",
      "Built a robust leadership bench with 3 ready-now successors identified for every business-critical role."
    ],
    year: "2021",
    link: "#"
  }
];

export const experiences: Experience[] = [
  {
    id: "aura-global",
    role: "Chief People Officer & Strategic Human Capital Leader",
    company: "Aura Global Enterprises",
    period: "2021 — Present",
    description: "Formulating and leading global human capital strategy, executive talent acquisition, workplace culture, and organizational design for an elite 5,000-person enterprise.",
    current: true,
    bulletPoints: [
      "Architected a comprehensive global operating model restructure, enhancing leadership throughput and organizational agility across EMEA, APAC, and Americas.",
      "Spearheaded executive coaching, leadership development, and succession planning programs for the top 120 leaders, ensuring enterprise executive readiness.",
      "Pioneered a modern wellness and flexible work framework that elevated overall engagement scores by 24% and established Aura as an Employer of Choice."
    ],
    technologies: ["Strategic Design", "Executive Coaching", "M&A Integration", "DE&I Leadership", "Succession Planning", "HR Tech Ecosystems"]
  },
  {
    id: "vanguard-tech",
    role: "VP of Strategic Talent & Culture",
    company: "Vanguard Tech Group",
    period: "2017 — 2021",
    description: "Directed global human capital initiatives, employer branding, talent acquisition strategies, and employee relations for a fast-scaling multi-disciplinary group.",
    bulletPoints: [
      "Overhauled recruitment mechanisms to scale the workforce from 600 to 2,200 employees, keeping talent retention rates 15% above the industry average.",
      "Created a data-driven performance management program focusing on continuous feedback, strategic alignment, and high-impact human output.",
      "Partnered with executive staff to resolve complex employee relations, workplace cultural shifts, and hybrid organizational layouts."
    ],
    technologies: ["Talent Sourcing", "Performance Systems", "Culture Overhaul", "Workforce Planning", "Compensation Architecture", "Employee Experience"]
  },
  {
    id: "meridian-consulting",
    role: "Director of Talent Management & Organizational Design",
    company: "Meridian Consulting Group",
    period: "2013 — 2017",
    description: "Provided bespoke human capital consulting for corporate clients in tech, finance, and consumer sectors, focusing on talent optimization and leadership transition.",
    bulletPoints: [
      "Led high-impact organizational design engagements for 15+ corporate clients, optimizing operational workflows and team topologies.",
      "Facilitated strategic leadership alignment retreats and custom team-building workshops for newly formed executive groups.",
      "Authored proprietary leadership assessment matrices used by Fortune 500 boards for talent evaluation and career development."
    ],
    technologies: ["Consulting", "Org Design", "Workforce Assessment", "Competency Mapping", "Retreat Facilitation", "Career Architecture"]
  }
];

export const skills: Skill[] = [
  // Strategy
  { id: "org-design", name: "Strategic Org Design", proficiency: 98, category: "strategy", iconType: "Award" },
  { id: "workforce-plan", name: "Workforce Planning", proficiency: 94, category: "strategy", iconType: "TrendingUp" },
  
  // Talent
  { id: "exec-acquisition", name: "Executive Search", proficiency: 96, category: "talent", iconType: "Users" },
  { id: "employer-brand", name: "Employer Branding", proficiency: 92, category: "talent", iconType: "Sparkles" },
  
  // Culture
  { id: "cult-transform", name: "Cultural Alignment", proficiency: 95, category: "culture", iconType: "Heart" },
  { id: "dei-frameworks", name: "DE&I Frameworks", proficiency: 90, category: "culture", iconType: "ShieldCheck" },
  
  // Development
  { id: "exec-coaching", name: "Executive Coaching", proficiency: 93, category: "development", iconType: "Compass" },
  { id: "leadership-dev", name: "Leadership Mentorship", proficiency: 95, category: "development", iconType: "Users" },
  
  // Operations
  { id: "hr-systems", name: "HR Tech Ecosystems", proficiency: 88, category: "operations", iconType: "Briefcase" },
  { id: "comp-architecture", name: "Compensation Banding", proficiency: 91, category: "operations", iconType: "Coins" }
];

export const testimonials: Testimonial[] = [
  {
    id: "richard-sterling",
    author: "Richard Sterling",
    position: "Chief Executive Officer",
    company: "Aura Global Enterprises",
    content: "Eléonore possesses a rare executive mastery that transforms human resources from a cost center into a powerful strategic driver. Her leadership design fundamentally elevated our global execution capability and unified our international corporate culture.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "beatrice-vance",
    author: "Beatrice Vance",
    position: "Board Director",
    company: "Vanguard Tech Group",
    content: "An exceptional strategist who combines rigorous analytical workforce insights with a deep, empathetic understanding of human behavior. Her organizational designs are absolute works of art that unlock performance and purpose.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  }
];
