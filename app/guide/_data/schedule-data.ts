import { EVENT_NAME_YEAR } from "@/constants";

import type { CalendarEvent } from "../_components/calendar-utils";

export const scheduleEvents: CalendarEvent[] = [
  // {
  //   title: "DISC X WildHacks Git/GitHub Workshop",
  //   description:
  //     "Join us on April 6th from 6:00–7:30 PM in TCHM177 for a hands-on workshop where you'll learn how to manage your projects, collaborate with others, and start building your developer portfolio! We'll cover all the essentials including how to set up repositories to understanding version control and writing pull requests. This session will give you the foundation you need to work like a pro.",
  //   start: new Date("2026-04-06T18:00:00-05:00"),
  //   end: new Date("2026-04-06T19:30:00-05:00"),
  //   location: "Tech M177",
  //   url: "/guide/workshops#disc-x-wildhacks-gitgithub-workshop",
  //   zoom: "https://northwestern.zoom.us/j/92894172756",
  // },
  // {
  //   title:
  //     "CANCELLED — Colorstack X WildHacks SQL & Databases Workshop",
  //   description:
  //     "Join us on April 7th from 6:00–7:00 PM in TCHM166 for a beginner-friendly workshop designed to get you querying with confidence! We'll walk you through how to design tables, write queries, and extract meaningful insights from data. By the end of the session, you'll have a solid understanding of how databases work and how to put them to use in your own projects.",
  //   start: new Date("2026-04-07T18:00:00-05:00"),
  //   end: new Date("2026-04-07T19:00:00-05:00"),
  //   location: "Tech M166",
  //   url: "/guide/workshops#colorstack-x-wildhacks-sql-databases-workshop",
  //   zoom: "https://northwestern.zoom.us/j/96017289357",
  // },
  // {
  //   title: "IMC Trading x WildHacks Tech Talk",
  //   description:
  //     "Join us on April 8th from 6:00–7:30 PM CT in Tech LR 3 for an exclusive Tech Talk with IMC engineers! Hear from a Software Engineer and a Hardware Engineer as they share what it's like to build technology at one of the world's leading trading firms. The session will wrap up with an open Q&A, and dinner will be provided. Don't miss this opportunity to learn about engineering life at IMC and explore recruiting opportunities! (https://imc.recsolu.com/app/collect/event/7f7mf8T8lS3kXHAntpLG9A)",
  //   start: new Date("2026-04-08T18:00:00-05:00"),
  //   end: new Date("2026-04-08T19:30:00-05:00"),
  //   url: "/guide/workshops#imc-trading-x-wildhacks-tech-talk",
  //   location: "Tech LR3",
  // },
  // {
  //   title:
  //     "Colorstack X WildHacks Python & FastAPI Workshop",
  //   description:
  //     "Join us on April 9th from 5:30–6:30 PM in TCHA110 for a hands-on workshop where you'll learn how to build and deploy your own web APIs using Python and FastAPI! We'll cover Python fundamentals to designing and running a real API endpoint to power your own projects and applications. Come build something real and walk away with skills you can use right away.",
  //   start: new Date("2026-04-09T17:30:00-05:00"),
  //   end: new Date("2026-04-09T18:30:00-05:00"),
  //   location: "Tech A110",
  //   url: "/guide/workshops#colorstack-x-wildhacks-python-fastapi-workshop",
  //   zoom: "https://northwestern.zoom.us/j/94749025701",
  // },
  // {
  //   title: "IEEE X WildHacks Command Line/Linux Workshop",
  //   description:
  //     "Join us on April 9th from 7:00–8:00 PM in TCHM128 for a workshop that will transform the way you interact with your computer! We'll break down the command line and Linux essentials to understand the tools that power real-world development environments. This session will give you the confidence to use the command line like a pro.",
  //   start: new Date("2026-04-09T19:00:00-05:00"),
  //   end: new Date("2026-04-09T20:00:00-05:00"),
  //   location: "Tech M128",
  //   url: "/guide/workshops#ieee-x-wildhacks-command-linelinux-workshop",
  //   zoom: "https://northwestern.zoom.us/j/92724703609",
  // },
  // {
  //   title: "EMCO X WildHacks Frontend Web Dev Workshop",
  //   description:
  //     "Join us on April 10th from 5:00–6:30 PM in TCHM177 for a beginner-friendly dive into the world of frontend web development! We'll cover the building blocks of the web and walk you through how to design and build your own webpage from scratch. Come see just how much you can build in just 90 minutes!",
  //   start: new Date("2026-04-10T17:00:00-05:00"),
  //   end: new Date("2026-04-10T18:30:00-05:00"),
  //   location: "Tech M177",
  //   url: "/guide/workshops#emco-x-wildhacks-frontend-web-dev-workshop",
  //   zoom: "https://northwestern.zoom.us/j/93439784644",
  // },
  // {
  //   title: "Sponsor Fair — IMC + MLH",
  //   description:
  //     "Meet with sponsors and learn about opportunities",
  //   start: new Date("2026-04-11T08:30:00-05:00"),
  //   end: new Date("2026-04-11T10:00:00-05:00"),
  //   location: "Tech A110",
  // },
  // {
  //   title: "Sponsor Fair — Claude",
  //   description:
  //     "Meet with sponsors and learn about opportunities",
  //   start: new Date("2026-04-11T08:30:00-05:00"),
  //   end: new Date("2026-04-11T10:00:00-05:00"),
  //   location: "Tech L170",
  // },
  // {
  //   title: "Sponsor Fair — Claude + Redbull",
  //   description:
  //     "Meet with sponsors and learn about opportunities",
  //   start: new Date("2026-04-11T08:30:00-05:00"),
  //   end: new Date("2026-04-11T10:00:00-05:00"),
  //   location: "Tech L170",
  // },

  {
    title: "Check-In",
    description:
      "Check-in for WildHacks 2027. Have your student ID and WildHacker Code ready.",
    start: new Date("2027-01-16T09:00:00-06:00"),
    end: new Date("2027-01-16T10:00:00-06:00"),
    location: "Tech L211",
    url: "/guide/logistics/checking-in",
  },

  {
    title: "Breakfast Bagels from Einstein Bros",
    description:
      "Saturday breakfast provided by Einstein Bros",
    start: new Date("2027-01-16T09:00:00-06:00"),
    end: new Date("2027-01-16T10:00:00-06:00"),
    location: "Tech L211",
    url: "/guide/logistics/food-and-drinks",
  },

  {
    title: "Opening Ceremony",
    description: `${EVENT_NAME_YEAR} Opening Ceremony`,
    start: new Date("2027-01-16T10:00:00-06:00"),
    end: new Date("2027-01-16T10:30:00-06:00"),
    location: "Tech L211",
  },

  {
    title: "Hacking Starts",
    description: "The hackathon officially begins!",
    start: new Date("2027-01-16T10:30:00-06:00"),
    end: new Date("2027-01-16T10:30:00-06:00"),
  },

  {
    title: "Team Formation Event",
    description:
      "Find teammates for your hackathon project",
    start: new Date("2027-01-16T10:30:00-06:00"),
    end: new Date("2027-01-16T11:00:00-06:00"),
    location: "Tech L211",
  },

  {
    title: "Lunch from Tomate Fresh Kitchen",
    description:
      "Saturday lunch provided by Tomate Fresh Kitchen",
    start: new Date("2027-01-16T12:30:00-06:00"),
    end: new Date("2027-01-16T01:00:00-06:00"),
    location: "Tech L211",
    url: "/guide/logistics/food-and-drinks",
  },

  {
    title: "Pizza Dinner from Papa John's",
    description: "Saturday dinner provided by Papa John's",
    start: new Date("2027-01-16T18:00:00-06:00"),
    end: new Date("2027-01-16T18:30:00-06:00"),
    location: "Tech L211",
    url: "/guide/logistics/food-and-drinks",
  },

  // TODO: double check url
  {
    title: "Round 1 of Judging",
    description: "Initial judging round for awards",
    start: new Date("2027-01-16T19:00:00-06:00"),
    end: new Date("2027-01-16T20:15:00-06:00"),
    location: "Tech M164",
    url: "/guide/judging-and-awards/how-judging-works#round-1---initial-judging",
  },

  // TODO: double check url
  {
    title: "Finalist Presentations",
    description: "Live presentations for final judging",
    start: new Date("2027-01-16T20:30:00-06:00"),
    end: new Date("2027-01-16T21:30:00-06:00"),
    location: "Tech L211",
    url: "/guide/judging-and-awards/how-judging-works#round-2---live-presentations",
  },

  {
    title: "Closing Ceremony",
    description:
      "WildHacks 2027 Closing Ceremony and Awards",
    start: new Date("2027-01-16T21:30:00-06:00"),
    end: new Date("2027-01-16T22:00:00-06:00"),
    location: "Tech L211",
  },

  // {
  //   title: "Lunch from Tomate Fresh Kitchen",
  //   description:
  //     "Saturday lunch provided by Tomate Fresh Kitchen",
  //   start: new Date("2026-04-11T12:30:00-05:00"),
  //   end: new Date("2026-04-11T13:00:00-05:00"),
  //   location: "Mudd 1st Floor",
  //   url: "/guide/logistics/food-and-drinks#saturday-lunch-from-tomate",
  // },
  // {
  //   title: "Mentors Block 1",
  //   description: "Get advice from amazing mentors",
  //   start: new Date("2026-04-11T13:00:00-05:00"),
  //   end: new Date("2026-04-11T17:00:00-05:00"),
  //   location: "Mudd 2nd Floor",
  // },
  // {
  //   title:
  //     "Finding Your Path in Tech with Women in Computing",
  //   description:
  //     "Join Women in Computing (WiC) and WildHacks for an engaging panel featuring three inspiring students sharing their journey through computer science, design, and beyond. Hear from Laura Felix, Sydney Hoppenworth, and Melanie Cuenca as they reflect on how they found their paths in tech, navigated internships at companies like Duolingo, Visa, Disney, and international research institutions, and grew through both challenges and leadership experiences.",
  //   start: new Date("2026-04-11T13:30:00-05:00"),
  //   end: new Date("2026-04-10T14:15:00-05:00"),
  //   url: "/guide/workshops#finding-your-path-in-tech-with-women-in-computing",
  // },
  // {
  //   title: "GitHub Copilot Session",
  //   description:
  //     "Come learn more about GitHub Copilot in this session!",
  //   start: new Date("2026-04-11T15:15:00-05:00"),
  //   end: new Date("2026-04-10T15:45:00-05:00"),
  // },
  // {
  //   title: "Google AI Studio",
  //   description:
  //     "Come learn more about Google AI in this session!",
  //   start: new Date("2026-04-11T15:45:00-05:00"),
  //   end: new Date("2026-04-10T16:30:00-05:00"),
  // },
  // {
  //   title: "Mentors Block 2",
  //   description: "Get advice from amazing mentors",
  //   start: new Date("2026-04-11T17:00:00-05:00"),
  //   end: new Date("2026-04-11T21:00:00-05:00"),
  //   location: "Mudd 2nd Floor",
  // },
  // {
  //   title: "Dinner from Papa John's Pizza",
  //   description:
  //     "Saturday dinner provided by Papa John's Pizza",
  //   start: new Date("2026-04-11T18:30:00-05:00"),
  //   end: new Date("2026-04-11T19:30:00-05:00"),
  //   location: "Mudd 1st Floor",
  //   url: "/guide/logistics/food-and-drinks#saturday-dinner-from-papa-johns-pizza",
  // },
  // // {
  // //   title: "!Light Event with MLH",
  // //   description: "Social event with MLH",
  // //   start: new Date("2026-04-11T20:30:00-05:00"),
  // //   end: new Date("2026-04-11T21:30:00-05:00"),
  // //   location: "Tech L3",
  // //   url: "https://guide.mlh.io/organizer-resources/host-exciting-mini-events/mlh-mini-events/light",
  // // },
  // // {
  // //   title: "Movie Night!",
  // //   description: "Social event: Movie Night",
  // //   start: new Date("2026-04-11T22:00:00-05:00"),
  // //   end: new Date("2026-04-12T00:00:00-05:00"),
  // //   location: "Tech L3",
  // // },
  // {
  //   title: "Midnight Snack from Insomnia Cookies",
  //   description:
  //     "Grab a sweet treat to fuel your late night coding!",
  //   start: new Date("2026-04-12T00:00:00-05:00"),
  //   end: new Date("2026-04-12T00:00:00-05:00"),
  //   location: "Mudd 1st Floor",
  //   url: "/guide/logistics/food-and-drinks#midnight-snack-from-insomnia-cookies",
  // },
  // {
  //   title: "Sunrise Walk Around the Lakefill",
  //   description:
  //     "Touch grass, see the sun, and enjoy the Evanston shoreline!",
  //   start: new Date("2026-04-12T06:15:00-05:00"),
  //   end: new Date("2026-04-12T00:00:00-05:00"),
  //   location: "Meet in Mudd 1st Floor",
  // },
  // {
  //   title: "Breakfast from Einstein Bros. Bagels",
  //   description:
  //     "Sunday breakfast provided by Einstein Bros. Bagels",
  //   start: new Date("2026-04-12T08:30:00-05:00"),
  //   end: new Date("2026-04-12T10:30:00-05:00"),
  //   location: "Mudd 1st Floor",
  //   url: "/guide/logistics/food-and-drinks#sunday-breakfast-from-einstein-bros-bagels",
  // },
  // {
  //   title: "Blanket Donation",
  //   description:
  //     "Come drop off your blanket if you'd like to donate it!",
  //   start: new Date("2026-04-12T10:30:00-05:00"),
  //   end: new Date("2026-04-12T12:15:00-05:00"),
  //   location: "Mudd 2nd Floor",
  // },
  // {
  //   title: "Submissions Due and Hacking Ends",
  //   description:
  //     "All project submissions must be submitted by this time. Hacking officially ends.",
  //   start: new Date("2026-04-12T11:00:00-05:00"),
  //   end: new Date("2026-04-12T11:00:00-05:00"),
  //   url: "/guide/project-guidelines/submission",
  // },
  // {
  //   title: "Games! (+ T-Shirt Distribution)",
  //   description:
  //     "Play games and meet new hackers. Also get free WildHacks T-Shirts!",
  //   start: new Date("2026-04-12T11:00:00-05:00"),
  //   end: new Date("2026-04-12T12:15:00-05:00"),
  //   location: "Tech LR2",
  // },
  // {
  //   title: "Scavenger Hunt Check In",
  //   description:
  //     "Did you find anything? Come to the second floor of Mudd to get a prize",
  //   start: new Date("2026-04-12T11:00:00-05:00"),
  //   end: new Date("2026-04-12T12:15:00-05:00"),
  //   location: "Mudd 2nd Floor",
  // },
  // {
  //   title: "Lunch from 10Q Chicken",
  //   description: "Sunday lunch provided by 10Q Chicken",
  //   start: new Date("2026-04-12T12:30:00-05:00"),
  //   end: new Date("2026-04-12T13:30:00-05:00"),
  //   location: "Mudd 1st Floor",
  //   url: "/guide/logistics/food-and-drinks#sunday-lunch-from-10q-chicken",
  // },
  // {
  //   title:
  //     "Crowd Favorite Sign Up Deadline (In the Dashboard!)",
  //   description: "Deadline to sign up for Crowd Favorite",
  //   start: new Date("2026-04-12T14:00:00-05:00"),
  //   end: new Date("2026-04-12T14:00:00-05:00"),
  //   // url: "",
  // },
  // {
  //   title: "Crowd Favorite Presentations",
  //   description: "Crowd Favorite project presentations",
  //   start: new Date("2026-04-12T14:00:00-05:00"),
  //   end: new Date("2026-04-12T15:30:00-05:00"),
  //   location: "LR4",
  //   url: "/guide/judging-and-awards/how-judging-works#crowd-favorite",
  // },
];
