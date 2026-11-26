export const me = {
  name: "Uju Ndukwu",
  email: "your@email.com", // TODO: put your real email here
  github: "https://github.com/Icaalex",
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO: your real LinkedIn URL
  hello: "hi, uju here.",
  bio: "Mechatronics student at UNN, Nigeria. I build AI agents and automations that run real business workflows, and I'm working my way toward robotics.",
};

export const projects = [
  {
    name: "Beeleva",
    line: "An AI operator for small businesses that remembers every customer. Built in 11 days for the Qwen Cloud Hackathon.",
    stack: ["Python", "FastAPI", "SQLite", "Qwen Cloud", "Railway"],
    links: [{ label: "code", href: "https://github.com/Icaalex/beeleva" }],
  },
  {
    name: "Giftaa",
    line: "A social gifting app with wishlists and event reminders, live for real users.",
    stack: ["React Native", "Expo"],
    links: [{ label: "live", href: "https://giftaa.com" }],
  },
  {
    name: "ShopSmart AI",
    line: "A hybrid machine-learning product recommendation engine, deployed on Streamlit Cloud.",
    stack: ["Python", "Streamlit", "Machine learning"],
    links: [{ label: "code", href: "https://github.com/Icaalex/shopsmart-ai" }],
  },
  {
    name: "n8n Automation Suite",
    line: "Two complete workflows: an AI agent with conversation memory, and a scheduled customer outreach pipeline that sends through Gmail. WhatsApp via Twilio is next.",
    stack: ["n8n", "OpenAI API", "Gmail", "Twilio"],
    links: [{ label: "github", href: "https://github.com/Icaalex" }],
  },
];

// Only list roles that are true. Employers can and do check.
export const jobs = [
  {
    org: "Intera",
    role: "Product & AI Associate",
    when: "Nov 2026 to present",
    points: [
      "Test the Ask Intera assistant against real student questions and flag visa and immigration answers for verification.",
      "Propose agentic upgrades to the assistant, starting with a proof-of-concept for agent-requested coach booking.",
      "Report product issues through a shared tracker so the dev team can prioritise fixes.",
    ],
  },
  {
    org: "Pecklog",
    role: "Founder, AI automation",
    when: "Ongoing",
    points: [
      "Build n8n workflows, AI automation pipelines and agentic systems for small businesses.",
      "Shipped a portfolio of workflows: an AI memory agent and a scheduled Gmail outreach automation.",
      "Document the builds publicly on X and LinkedIn.",
    ],
  },
  {
    org: "APWEN UNN",
    role: "Technical Secretary & Graphic Designer",
    when: "Ongoing",
    points: [
      "Technical secretary for the UNN collegiate chapter of the Association of Professional Women Engineers of Nigeria.",
      "Design the chapter's graphics for events and communications.",
    ],
  },
];

export const tech = ["Python", "FastAPI", "React", "React Native", "Node.js", "n8n"];
