/**
 * Personal details used across the site.
 * Update LINKEDIN_URL here — it is the only place the profile link is defined.
 */
export const LINKEDIN_URL = "https://www.linkedin.com/in/arunkumar-k-95bb953a6";

export const profile = {
  name: "Arunkumar K",
  role: "Frontend Engineer",
  email: "arunkumaroffice378@gmail.com",
  location: "Tenkasi, Tamil Nadu",
  preferredLocations: ["Chennai", "Bengaluru"],
  headline: "Building Scalable Frontend Applications with Performance and Reliability.",
  heroIntro:
    "Frontend Engineer with approximately 2 years of experience at Zoho, building interactive, scalable, and maintainable web applications.",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#interests", label: "Interests" },
  { href: "#direction", label: "Direction" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export const experience = {
  title: "Frontend Developer",
  company: "Zoho Corporation",
  location: "Tenkasi, Tamil Nadu",
  duration: "June 2024 – Present",
  product: "Learning Management System (LMS)",
  highlight:
    "Built more than 100 dynamic and scalable frontend components for a production LMS.",
  points: [
    "Developing and maintaining frontend functionality with JavaScript and frontend frameworks, including React.js and Ember.js.",
    "Building responsive web pages and reusable interface pieces that stay maintainable as the product grows.",
    "Implementing and managing application state, and integrating APIs so the interface stays in step with application data.",
    "Improving how data is retrieved and reducing unnecessary processing in the frontend.",
    "Debugging and investigating frontend issues with browser developer tools.",
    "Working on frontend applications that stay reliable and efficient in day-to-day product development.",
  ],
};

export const skillGroups = [
  {
    title: "Frontend Technologies",
    note: "Languages and frameworks used in product work.",
    items: ["JavaScript", "React.js", "Ember.js", "TypeScript", "HTML", "CSS", "LESS"],
  },
  {
    title: "Frontend Engineering",
    note: "How I structure and ship interface work.",
    items: [
      "Component Architecture",
      "Reusable Component Development",
      "State Management",
      "API Integration",
      "Data Handling",
      "Responsive Interfaces",
      "Asynchronous Operations",
      "Frontend Debugging",
      "Troubleshooting",
    ],
  },
  {
    title: "Browser and Frontend Systems",
    note: "Frontend knowledge of how the browser talks to servers and stays reliable. These are not backend skills.",
    items: [
      "Browser Developer Tools",
      "Browser Behavior",
      "Client-Side Performance Optimization",
      "Frontend Reliability",
      "Network Communication",
      "HTTP Communication",
      "REST API Concepts",
      "Caching Concepts",
      "API Failure Handling",
      "Request Cancellation",
      "Asynchronous Operations",
    ],
  },
  {
    title: "Backend Familiarity",
    note: "Fundamentals only. I am not positioning myself as a backend developer.",
    items: ["Node.js", "MySQL Fundamentals"],
  },
  {
    title: "AI-Assisted Development",
    note: "Tools I use while writing and understanding application code. I do not build AI or machine-learning products.",
    items: [
      "Daily use of Cursor AI",
      "AI-assisted coding",
      "Debugging with AI assistance",
      "Understanding existing code",
      "Improving development productivity through AI tools",
    ],
  },
];

export const engineeringInterests = [
  {
    title: "React Architecture",
    detail: "How components, state, and data flow stay clear as a product grows.",
  },
  {
    title: "Browser Behavior",
    detail: "What the browser is doing when the interface updates, loads, or fails.",
  },
  {
    title: "API Communication",
    detail: "How the frontend requests data and presents it without hiding failure.",
  },
  {
    title: "Network Management",
    detail: "HTTP, REST, and how requests behave under real network conditions.",
  },
  {
    title: "Asynchronous Operations",
    detail: "Ordering, cancellation, and the states between a request and a result.",
  },
  {
    title: "Caching",
    detail: "When reused data helps, and when stale data hurts the interface.",
  },
  {
    title: "Frontend Debugging",
    detail: "Tracing a symptom back to the code, the network, or the browser.",
  },
  {
    title: "Performance Optimization",
    detail: "Reducing unnecessary work so pages stay responsive.",
  },
  {
    title: "Application Reliability",
    detail: "Interfaces that keep working when data, timing, or the network is imperfect.",
  },
];

export const education = [
  {
    title: "BBA",
    place: "Bharathidasan University",
    detail: "Currently pursuing through correspondence.",
    duration: "June 2025 – June 2028",
  },
  {
    title: "Frontend Development",
    place: "Zoho Schools",
    detail: "Training focused on frontend development before joining product work.",
    duration: "June 2023 – May 2024",
  },
  {
    title: "Diploma in Mechanical Engineering",
    place: "P.A.C. Ramasamy Raja Polytechnic College",
    detail: "95%",
    duration: "January 2020 – January 2023",
  },
];
