export const profile = {
  name: "Yash Arya",
  location: "Vancouver, BC",
  latitude: 49.2827,
  longitude: -123.1207,
  timeZone: "America/Vancouver",
  introduction: "Building AI agents that help teams win more business.",
  moniker: "Collecting Dots",
  portrait: "/assets/yash-portrait.webp",
  roles: {
    current: { name: "Klue", role: "AI Operations", logo: "/assets/klue-brand-wordmark.svg", wordmark: true, href: "#klue" },
    previous: [
      { name: "Opal Software", logo: "/assets/opal-wordmark.png", wordmark: true, href: "#opal" }
    ]
  },
  calendar: "https://cal.com/meet-yasharya/30min"
};

const hiring = "https://www.yasharya.info/hireyash";
const specDevpost = "https://devpost.com/software/openapi-schema-to-mcp-server";
const yapprRetrospective = "https://www.yasharya.info/casestudy2.html";
const lindy = "https://trylindy.vercel.app/";

export const experience = [
  {
    id: "klue",
    year: "2026",
    route: "YVR",
    logos: [{ src: "/assets/klue-brand-icon.png", url: "https://klue.com/" }],
    company: "Klue",
    href: "https://klue.com/",
    current: true,
    role: profile.roles.current.role,
    desc: "I build agents and automations for the revenue team, including a tool for preparing personalized demos and a shared gateway for AI models.",
    cases: [
      { title: "Sales Demo Agent", desc: "Personalized demo prep for the revenue team", to: "/sales-demo-agent" },
      { title: "AI Router", desc: "Model selection, failover, and cost visibility", to: "/ai-router" }
    ]
  },
  {
    id: "advo",
    year: "2026",
    route: "YVR",
    logos: [{ src: "/assets/advo.png", url: "https://runadvo.com/" }],
    company: "Advo",
    href: "https://runadvo.com/",
    role: "Founder",
    roleInline: true,
    desc: "I put together the offer and site for a workflow automation agency and handle discovery calls with small businesses."
  },
  {
    id: "opal",
    year: "2025",
    route: "YVR",
    logos: [{ src: "/assets/opal.png" }],
    company: "Opal Software",
    role: "Product Analyst Intern",
    desc: "I built outbound and lead enrichment automations and prepared market research and diligence materials for a capital raise."
  },
  {
    id: "projects",
    year: "2025",
    route: "SFO / YVR",
    logos: [],
    company: "Independent projects",
    role: "Developer tools and consumer prototypes",
    desc: "A team-built developer tool alongside experiments in voice journaling and workout discovery.",
    cases: [
      { title: "Spec2MCP", desc: "OpenAPI specifications into MCP server schemas", to: "/spec2mcp" },
      { title: "Yappr", desc: "A solo voice journaling prototype", to: "/yappr" },
      { title: "Lindy", desc: "Save workouts from social videos", to: "/lindy" }
    ]
  },
  {
    id: "ubc-rec",
    year: "2025",
    route: "YVR",
    logos: [],
    company: "UBC Athletics and Recreation",
    href: "https://recreation.ubc.ca/",
    role: "Operations Staff",
    desc: "I supported front-desk operations, including memberships, member questions, and point-of-sale reconciliation."
  },
  {
    id: "hackathons",
    year: "2023–24",
    route: "YVR / SEA",
    logos: [],
    company: "Hackathon projects",
    role: "Team builds",
    desc: "Experiments in accessible navigation, customer reviews, and how different outlets frame the news.",
    cases: [
      { title: "ExploreAble", desc: "Voice-led indoor navigation prototype", to: "/exploreable" },
      { title: "FitSight", desc: "Review analytics for gyms", to: "/fitsight" },
      { title: "SpectrumAI", desc: "Compare how news sources cover a story", to: "/spectrumai" }
    ]
  },
  {
    id: "ubc",
    year: "2022",
    route: "SIN > YVR",
    logos: [
      { src: "/assets/gdsc.png", name: "Google Developer Student Club" },
      { src: "/assets/eprojects.png", name: "eProjects UBC" },
      { src: "/assets/frc-mark.png", name: "Founders Running Club" }
    ],
    company: "UBC and community",
    href: "https://www.ubc.ca/",
    role: "BSc, Computer Science and Physics · Expected May 2027",
    desc: "I moved from Singapore to study at UBC. I’ve led the Google Developer Student Club, worked on corporate relations at eProjects, and now co-lead Founders Running Club Vancouver.",
    cases: [
      { title: "After the Build", desc: "Notes on product decisions and lessons learned", to: "/after-the-build" }
    ]
  }
];

export const memories = [
  { src: "/folio/memories/singapore.jpg", caption: "Home, Singapore" },
  { src: "/assets/panorama-ridge.jpg", caption: "Panorama Ridge, BC" },
  { src: "/assets/frc.jpg", caption: "Saturday with FRC Vancouver" },
  { src: "/assets/running.jpg", caption: "Great Trek half marathon" },
  { src: "/folio/memories/hackathon.jpg", caption: "MCP hackathon, San Francisco" }
];

export const email = "mailto:arya.yash112@gmail.com";

export const social = [
  { label: "GitHub", href: "https://github.com/yasharya1", icon: "/assets/github-brand.svg" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yash-ar/", icon: "/assets/linkedin-brand.png" },
  { label: "Email", href: email, icon: "/assets/gmail-brand.svg" },
  { label: "Cal.com", href: profile.calendar }
];

const overview = body => ({ type: "overview", label: "Overview", body });
const detail = (title, body) => ({ type: "deep-dive", title, body });
const image = (src, caption, aspect) => ({ type: "figure", media: { src }, caption, aspect, wide: true });
const source = (title, href) => ({ type: "source", title, href });

export const caseStudies = [
  {
    slug: "/sales-demo-agent",
    homeOnly: true,
    title: "Sales Demo Agent",
    years: "2026",
    platforms: "Klue · AI Operations",
    blurb: "Helping account executives prepare personalized demos without hours of manual prep.",
    sections: [
      overview("Preparing a tailored demo meant a lot of work by hand. I built and own the agent that helps the revenue team do that preparation."),
      image("/assets/projects/sales-demo-agent.webp", "Workflow diagram based on Yash’s write-up of the Sales Demo Agent", 960 / 600),
      detail("Where it fits", "The workflow gives account executives a personalized starting point. Around the period described on my hiring page, six account executives were using it."),
      source("Read more on my hiring page", hiring)
    ]
  },
  {
    slug: "/ai-router",
    homeOnly: true,
    title: "AI Router",
    years: "2026",
    platforms: "Klue · AI infrastructure",
    blurb: "A shared gateway for the models used by Klue’s automations.",
    sections: [
      overview("I built the central gateway Klue’s automations use to call AI models. The router uses a pool of models re-ranked each week by benchmarks and pricing."),
      image("/assets/projects/ai-router.webp", "Workflow diagram based on Yash’s write-up of the AI Router", 960 / 600),
      detail("Routing and reliability", "The gateway selects a model for each task, handles failover, and logs calls by caller and team so teams can track cost."),
      detail("Usage", "The router peaked at more than 2,500 AI calls in a day, as recorded in my résumé."),
      source("Read more on my hiring page", hiring)
    ]
  },
  {
    slug: "/spec2mcp",
    title: "Spec2MCP",
    years: "2025",
    platforms: "Web · Hackathon",
    blurb: "An OpenAPI specification in, an MCP tool schema out.",
    sections: [
      overview("At the World’s Biggest MCP Hackathon, our team built a converter that makes it easier to turn existing API specifications into schemas for MCP tools."),
      image("/assets/spec-preview.jpg", "Schema output from the team’s Devpost submission", 806 / 566),
      detail("The flow", "Import an OpenAPI specification, choose endpoints, and inspect the schema before exporting it."),
      detail("Team", "Built with Adrian Lam, Daniel Lima, and Shreyas Goyal."),
      source("See the team demo on Devpost", specDevpost)
    ]
  },
  {
    slug: "/yappr",
    title: "Yappr",
    years: "2025",
    platforms: "iOS · Prototype",
    blurb: "Exploring a simpler way to keep a journal by speaking instead of typing.",
    sections: [
      overview("Yappr explored a voice journaling prompt delivered as a scheduled phone call. I also prototyped a simpler manual recording flow."),
      image("/assets/yappr-preview.webp", "Yappr’s original Figma prototype", 2904 / 2072),
      detail("Where I stopped", "I paused the project before launch after running into complexity with the calling workflow and multi-user backend."),
      source("Read the original retrospective", yapprRetrospective)
    ]
  },
  {
    slug: "/lindy",
    title: "Lindy",
    years: "2025",
    platforms: "iOS · Fitness",
    blurb: "Save a workout from a social video and turn it into a routine you can follow.",
    sections: [
      overview("Lindy pulls workout information from social videos and organizes it into exercises, sets, and reps. Saved routines are collected together so they’re easy to find later."),
      image("/assets/projects/lindy.webp", "Lindy’s workout library and exercise detail screens", 960 / 600),
      source("Visit Lindy", lindy)
    ]
  },
  {
    slug: "/exploreable",
    title: "ExploreAble",
    years: "2024",
    platforms: "Web · nwHacks",
    blurb: "A voice-led prototype for finding your way through unfamiliar indoor spaces.",
    sections: [
      overview("Our team combined indoor routing with spoken directions and audio descriptions. We also prototyped voice input and a high-contrast interface."),
      image("/assets/projects/exploreable.webp", "ExploreAble’s original indoor route screen, from the nwHacks project repository", 1043 / 599),
      source("See the team’s Devpost submission", "https://devpost.com/software/exploreable")
    ]
  },
  {
    slug: "/fitsight",
    title: "FitSight",
    years: "2024",
    platforms: "Web · ProduHacks",
    blurb: "A hackathon prototype for making sense of a gym’s online reviews.",
    sections: [
      overview("FitSight brings reviews from several platforms into one place. The prototype analyzes sentiment and summarizes patterns that gym owners can act on."),
      image("/assets/projects/fitsight.webp", "The FitSight dashboard from the team’s ProduHacks submission", 2508 / 1410),
      source("See the team’s Devpost submission", "https://devpost.com/software/fitsight-see-further-grow-faster")
    ]
  },
  {
    slug: "/spectrumai",
    title: "SpectrumAI",
    years: "2023",
    platforms: "Web · DubHacks",
    blurb: "A prototype for comparing how different sources cover the same news story.",
    sections: [
      overview("We gathered articles about a shared topic, summarized them, and grouped them by perspective. I worked on the back end that gathered and categorized the articles."),
      image("/assets/projects/spectrumai.webp", "SpectrumAI’s search screen, rendered from the original DubHacks frontend", 960 / 600),
      source("See the team’s Devpost submission", "https://devpost.com/software/spectrumai")
    ]
  },
  {
    slug: "/after-the-build",
    title: "After the Build",
    years: "Ongoing",
    platforms: "Writing",
    blurb: "Notes on product decisions and what happened after building.",
    sections: [
      overview("I write case studies and product breakdowns to understand what makes products work, where they get stuck, and what I’d do differently."),
      image("/assets/projects/after-the-build.webp", "The After the Build masthead on Yash’s writing site", 960 / 600),
      source("Read After the Build", "https://www.yasharya.info/after-the-build.html")
    ]
  }
];

export const projectImages = new Map(caseStudies.flatMap(study => {
  const imageSection = study.sections.find(section => section.type === "figure");
  return imageSection ? [[study.slug, imageSection.media.src]] : [];
}));
