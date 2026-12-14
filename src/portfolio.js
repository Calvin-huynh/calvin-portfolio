export const profile = {
  name: "Calvin Huynh",
  location: "Twin Cities, Minnesota",
  email: "calvinhuynh2005@gmail.com",
  linkedin: "https://www.linkedin.com/in/calvinkhuynh/",
  github: "https://github.com/Calvin-huynh",
  summary: "I’m a University of Minnesota computer science student building practical tools with data, software, and machine learning.",
  about: "I like working on problems where I can see what the result is useful for. I used pickleball to study how ratings predict match winners, worked on a video-review tool for players, and helped my family’s salon make its location and booking information easier to find. My approach is to start with a simple version, test it, and be clear about what the results do and don’t show.",
};

export const education = {
  degree: "B.S. in Computer Science",
  school: "University of Minnesota Twin Cities · College of Science and Engineering",
  period: "Expected December 2026",
  coursework: ["Data Science", "Artificial Intelligence", "User Experience", "Statistics in R", "Algorithms and Data Structures"],
};

export const skills = [
  { title: "Data Analytics", items: ["SQL", "pandas", "NumPy", "Matplotlib", "R", "Data cleaning and visualization"] },
  { title: "Artificial Intelligence & Machine Learning", items: ["scikit-learn", "Logistic regression", "Decision trees", "Model evaluation", "OpenCV"] },
  { title: "Programming", items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "Git"] },
  { title: "Web Development", items: ["React", "HTML", "CSS", "Tailwind CSS", "FastAPI", "REST APIs"] },
  { title: "Cloud Technologies", items: ["AWS fundamentals", "Google Colab", "Vercel"] },
];

export const experience = [
  { role: "Salon Operations Assistant", organization: "Tram’s Hair Styling", period: "Aug 2018–Present", location: "Minneapolis, MN", description: "Coordinate appointments and client communications. Worked on website updates to make location and booking information easier to find." },
  { role: "Food & Beverage Associate", organization: "Target", period: "May 2024–Feb 2026", location: "Roseville, MN", description: "Supported daily food and beverage operations, helped customers, and trained new team members on store procedures." },
  { role: "Teaching Assistant", organization: "Irondale High School", period: "Jan 2023–Jun 2023", location: "", description: "Tutored students one-on-one and in small groups and supported classroom activities." },
  { role: "Cashier / Grocery Associate", organization: "Cub Foods", period: "May 2022–Sep 2022", location: "St. Anthony, MN", description: "Handled customer transactions and helped train new staff on store procedures." },
];

export const projects = [
  {
    id: "pickleball-prediction",
    title: "Professional Pickleball Match Prediction",
    category: "Data science",
    status: "Course project",
    summary: "Can pre-match DUPR ratings predict who wins? I compared two models with the simplest possible pick: the team with the higher average rating.",
    stack: ["Python", "pandas", "scikit-learn", "Matplotlib"],
    metrics: [{ value: "388", label: "unique matches" }, { value: "95", label: "held-out matches" }],
    media: { src: "/images/dupr-results.svg", alt: "Observed favorite win rates rose across four DUPR gap ranges, from 7 of 16 to 35 of 35.", caption: "Chart recreated from the saved notebook’s held-out results." },
    links: [{ label: "Original notebook figure", href: "/images/dupr-notebook.png" }],
    details: [
      { label: "Method", text: "Cleaned historical men’s doubles records, removed duplicate match IDs and split by date. Used the difference between the two teams’ average DUPR ratings as the feature." },
      { label: "Result", text: "The higher-rated team rule got 80 of 95 right (84.2%). Logistic regression and the decision tree each got 79 of 95 (83.2%). Logistic regression adds a way to estimate win probability, even though it didn’t improve winner picks in this sample." },
      { label: "Limitation", text: "DUPR labels these ratings pre-match, but I couldn’t verify precisely when they were captured relative to play. Players also repeat across matches. This is one holdout, not a claim about future accuracy." },
    ],
  },
  {
    id: "small-business-web",
    title: "Small-Business Web & AI Automation Service",
    category: "Web development",
    status: "Website prototype",
    summary: "A website and booking workflow for a family salon, built around the questions customers ask before they call or visit.",
    stack: ["HTML", "CSS", "JavaScript", "Python"],
    details: [
      { label: "What I worked on", text: "Created website and location information for Tram’s Hair Styling, and explored a booking-request workflow that could give staff a clearer way to respond." },
      { label: "Business value", text: "Customers can find where the salon is and how to reach it. A request-only workflow also keeps staff in control of which appointments are confirmed." },
      { label: "Scope", text: "The booking workflow was prototyped. I’m not claiming confirmed online bookings, live AI automation, or a measured revenue increase." },
    ],
  },
  {
    id: "pickleball-analyzer",
    title: "Pickleball Match Analyzer",
    category: "Computer vision",
    status: "Prototype",
    summary: "A video-review tool that surfaces candidate rally events and lets a reviewer correct them before turning them into coaching notes.",
    stack: ["Python", "OpenCV", "FastAPI", "React"],
    media: { src: "/images/analyzer-review.jpg", alt: "The analyzer review controls highlight editable rally structure and filters for low-confidence, unreviewed, and corrected events.", caption: "Actual prototype interface; cropped to omit test footage." },
    details: [
      { label: "What it does", text: "Pairs match footage with an editable event timeline. Uncertain detections can be held for review rather than counted as confirmed contacts." },
      { label: "What testing showed", text: "In one limited clip test, false contacts in idle footage went from three to zero. The tested serve and ball detections still missed, so the prototype is not reliable enough for automatic match statistics." },
      { label: "Why it matters", text: "A reviewable timeline can make it easier to revisit the moments that matter without trusting every automated label." },
    ],
  },
  {
    id: "business-automation",
    title: "AI Business Operations & Automation Platform",
    category: "Applied AI",
    status: "Private prototype",
    summary: "A private dashboard for organizing work across several AI assistants and exploring how a person can review what they propose.",
    stack: ["TypeScript", "Next.js", "OpenAI Agents SDK", "Cloudflare Workers"],
    details: [
      { label: "Workflow", text: "The private dashboard brings separate agent workstreams into one place. Review before sending, activity history, and scheduling controls are design goals." },
      { label: "Why it matters", text: "A queue with clear ownership could help small teams spend less time sorting repeat requests and make it easier to see what still needs attention." },
      { label: "Scope", text: "This is a private prototype. It has no verified adoption, time savings, or customer deployments." },
    ],
  },
  {
    id: "prediction-markets",
    title: "Prediction Market Analyzer & Bot",
    category: "Software & analytics",
    status: "Paper-trading prototype",
    summary: "A paper-trading project for evaluating market opportunities and logging simulated decisions without placing real trades.",
    stack: ["Python", "REST APIs", "SQLite", "AI-assisted development"],
    details: [
      { label: "What it does", text: "Designed a workflow to compare model estimates with market prices, record simulated decisions and review assumptions before judging the results." },
      { label: "Why it matters", text: "A record of inputs and decisions makes a test easier to audit and helps separate model behavior from assumptions about market prices, fills, or costs." },
      { label: "Scope", text: "Paper/demo only. No real-money execution, verified investment returns, or production performance claims." },
    ],
  },
  {
    id: "co-calendar",
    title: "Co-Calendar User Experience Project",
    category: "UX research",
    status: "Team prototype",
    summary: "A Figma prototype for finding mutual free time, with usability testing that exposed where a group’s calendar was too hard to find.",
    stack: ["Figma", "User interviews", "Usability testing", "Affinity mapping"],
    details: [
      { label: "My contribution", text: "Interviewed a participant about a real scheduling attempt and helped shape the tasks used to demonstrate the prototype." },
      { label: "What the team learned", text: "In testing, a participant searched the group chat for the calendar. The team proposed making the calendar the first view and moving messaging to a separate button." },
      { label: "Why it matters", text: "Even positive ratings can hide a confusing first click. The next test would check whether participants find the calendar and finish without hints." },
    ],
  },
];
