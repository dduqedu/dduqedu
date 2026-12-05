// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE: it holds all of your content.
//  Put images in /public and reference them like "/my-photo.jpg".
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Daniel Duquette",
  title: "Educator - Producer - Maker",
  avatar: "/me.pdf", // replace with your photo, e.g. "/me.jpg"
  email: "dduqedu@gmail.com",
  cv: "/cv.pdf", // drop your CV into /public/cv.pdf
  footer: `© Daniel Duquette. ${new Date().getFullYear()} All rights reserved`,
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "www.linkedin.com/in/daniel-duquette-272389263" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@KWhiz" },
  ],
};

export const facts = [
  { value: "10", label: "Years of work experience" } { value: "Lots", label: "of Projects" } 
];

// `image` is optional. Without it the card shows a neutral placeholder.
export const projects = [
  { title: "Video Game Design: Documentation Cycle", description: "Short description of what you built and the tech you used.", href: "https://example.com", image: "" },
  { title: "After-School Board Games Club", description: "A year-long club that teaches collaboration, strategic thinking, and English through structured play.", href: "https://example.com", image: "" },
  { title: "Live Audio Production", description: "Live sound for sports broadcasts, conferences, and events, with up to 50 sources routed into one stream mix.", href: "https://example.com", image: "" },
  { title: "Photography & Client Graphics", description: "Event coverage and social graphics for brands, built around a repeatable workflow and short turnarounds.", href: "https://example.com", image: "" },
  { title: "Guitar Builds and Router Jigs", description: "One guitar built from raw lumber (2009), one kit guitar refined thirteen years later (2022), plus the jigs that made repeat cuts consistent.", href: "https://example.com", image: "" },
  { title: "FIRST Robotics: Machined Gears and Frame Components (2009)", description: "Gears and frame parts for a competition robot, cut on CNC machines and manual lathes and mills.", href: "https://example.com", image: "" },
];

// The design doesn't include a Skills view, so this is a simple default.
export const skills = [
  "Communication", "Adaptability", "Continous Learning", "Curriculum Design", "Audio Production", "Video Production",
  "Photography", "Design", "Motion Graphics", "Woodworking", "Metalworking", "3D Printing",
];
