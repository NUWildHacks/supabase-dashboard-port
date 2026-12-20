import type { InlineSegment } from "../types";

type MapRow = {
  readonly name: InlineSegment[];
  readonly location: InlineSegment[];
  readonly description: string;
  readonly capacity?: string;
  readonly photoHref?: string;
  readonly notes?: string;
};

const text = (content: string): InlineSegment[] => [
  { content },
];

export const saturdaySpaces: MapRow[] = [
  {
    name: text("Opening Ceremony"),
    location: [
      {
        content: "Tech L211",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
      },
    ],
    description: "Opening Ceremony",
    capacity: "168",
    notes: "Main stage room for opening ceremony.",
  },

  // {
  //   name: text("To be Announced"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M113&room-floor=1&room-id=863&room-ingress=",
  //     },
  //   ],
  //   description: "Overflow room for Opening Ceremony",
  //   capacity: "0",
  //   notes:
  //     "Ensure you arrive early to Opening Ceremony to claim a spot in the main room.",
  // },

  // {
  //   name: text("Sponsor Fair — Claude + Redbull"),
  //   location: [
  //     {
  //       content: "Tech L170",
  //       href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L170&room-floor=1&room-id=788&room-ingress=",
  //     },
  //   ],
  //   description: "Sponsor Fair",
  //   capacity: "23",
  //   notes: "Drop in anytime during expo hours.",
  // },
  // {
  //   name: text("Sponsor Fair — IMC + MLH"),
  //   location: [
  //     {
  //       content: "Tech L168",
  //       href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L168&room-floor=1&room-id=787&room-ingress=",
  //     },
  //   ],
  //   description: "Sponsor Fair",
  //   capacity: "25",
  //   notes: "Drop in anytime during expo hours.",
  // },

  {
    name: text("Meals"),
    location: [
      {
        content: "Tech L211",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
      },
    ],
    description: "Meal Distribution and Consumption",
  },

  {
    name: text("Help Desk / WildSnacks"),
    location: [
      {
        content: "Tech L211",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
      },
    ],
    description: "Help Desk and Snacks",
    notes:
      "Organizer staffed area with snacks and supplies.",
  },

  {
    name: text("General Collaboration"),
    location: [
      {
        content: "Tech L211",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
      },
    ],
    description: "Collaboration Space",
    // notes: "Open collaboration zone.",
    capacity: "168",
  },

  {
    name: text("Collaboration 1"),
    location: [
      {
        content: "Tech L361",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L361&room-floor=3&room-id=829&room-ingress=",
      },
    ],
    description: "Collaboration Space",
    capacity: "98",
  },

  {
    name: text("Collaboration 2"),
    location: [
      {
        content: "Tech M152",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M152&room-floor=1&room-id=872&room-ingress=",
      },
    ],
    description: "Collaboration Space",
    capacity: "56",
  },

  {
    name: text("Collaboration 3"),
    location: [
      {
        content: "Tech M164",
        href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M164&room-floor=1&room-id=874&room-ingress=",
      },
    ],
    description: "Collaboration Space",
    capacity: "56",
  },

  // {
  //   name: text("Collaboration 3"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: ""
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // //
  // // TECH: GROUND FLOOR
  // //
  // {
  //   name: text("Collaboration 4"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG52&room-floor=0&room-id=850&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 5"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG62&room-floor=0&room-id=853&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 6"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG66&room-floor=0&room-id=855&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 7"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG68&room-floor=0&room-id=850&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 8"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG72&room-floor=0&room-id=857&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 9"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=MG28&room-floor=0&room-id=971&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // //
  // // TECH: FIRST FLOOR
  // //
  // {
  //   name: text("Collaboration 10"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M128&room-floor=1&room-id=867&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 11"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M120&room-floor=1&room-id=867&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 12"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M166&room-floor=1&room-id=876&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 13"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M177&room-floor=1&room-id=877&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 14"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L158&room-floor=1&room-id=785&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // //
  // // TECH: SECOND FLOOR
  // //
  // {
  //   name: text("Collaboration 15"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=F280&room-floor=2&room-id=1107&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 16"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=F281&room-floor=2&room-id=1108&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 17"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 18"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L221&room-floor=2&room-id=796&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // {
  //   name: text("Collaboration 19"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L251&room-floor=2&room-id=800&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },

  // //
  // // TECH: THIRD FLOOR
  // //
  // {
  //   name: text("Collaboration 20"),
  //   location: [
  //     {
  //       content: "To be Announced",
  //       // href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M338&room-floor=3&room-id=933&room-ingress=",
  //     },
  //   ],
  //   description: "Collaboration Space",
  //   capacity: "0",
  // },
];

// no Sunday spaces
// export const sundaySpaces: MapRow[] = [
//   {
//     name: text("LR2"),
//     location: [
//       {
//         content: "Tech LR2",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=Lr2&room-floor=1&room-id=789&room-ingress=",
//       },
//     ],
//     description: "Closing Ceremony",
//     capacity: "284",
//     notes: "Closing ceremony venue.",
//   },
//   {
//     name: text("Crowd Favorite"),
//     location: [
//       {
//         content: "Tech LR2",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=Lr2&room-floor=1&room-id=789&room-ingress=",
//       },
//     ],
//     description: "Crowd Favorite",
//     capacity: "284",
//     notes: "Public-facing demos for crowd voting.",
//   },
//   {
//     name: text("Meals"),
//     location: text("Tech"),
//     description: "Meal Distribution",
//   },
//   {
//     name: text("Help Desk / WildSnacks"),
//     location: text("Mudd 2nd Floor"),
//     description: "Help Desk and Snacks",
//     notes:
//       "Organizer staffed area with snacks and supplies.",
//   },
//   {
//     name: text("General Collaboration"),
//     location: text("Mudd 3rd Floor"),
//     description: "Collaboration Space",
//   },
//   {
//     name: text("Collaboration 1"),
//     location: text("Mudd 3001"),
//     description: "Collaboration Space",
//     // capacity: "TBD",
//   },
//   {
//     name: text("Collaboration 2"),
//     location: text("Mudd 3501"),
//     description: "Collaboration Space",
//     capacity: "TBD",
//   },
//   {
//     name: text("Collaboration 3"),
//     location: text("Mudd 3514"),
//     description: "Collaboration Space",
//     // capacity: "TBD",
//   },
//   //
//   // TECH: GROUND FLOOR
//   //
//   {
//     name: text("Collaboration 4"),
//     location: [
//       {
//         content: "Tech LG52",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG52&room-floor=0&room-id=850&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "36",
//   },
//   {
//     name: text("Collaboration 5"),
//     location: [
//       {
//         content: "Tech LG62",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG62&room-floor=0&room-id=853&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "20",
//   },
//   {
//     name: text("Collaboration 6"),
//     location: [
//       {
//         content: "Tech LG66",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG66&room-floor=0&room-id=855&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "35",
//   },
//   {
//     name: text("Collaboration 7"),
//     location: [
//       {
//         content: "Tech LG68",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG68&room-floor=0&room-id=1062&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "23",
//   },
//   {
//     name: text("Collaboration 8"),
//     location: [
//       {
//         content: "Tech LG72",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=LG72&room-floor=0&room-id=857&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "20",
//   },
//   {
//     name: text("Collaboration 9"),
//     location: [
//       {
//         content: "Tech MG28",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=MG28&room-floor=0&room-id=971&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "35",
//   },
//   //
//   // TECH: FIRST FLOOR
//   //
//   {
//     name: text("Collaboration 10"),
//     location: [
//       {
//         content: "Tech M120",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M120&room-floor=1&room-id=867&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "28",
//   },
//   {
//     name: text("Collaboration 11"),
//     location: [
//       {
//         content: "Tech M128",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M128&room-floor=1&room-id=867&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "40",
//   },
//   {
//     name: text("Collaboration 12"),
//     location: [
//       {
//         content: "Tech M166",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M166&room-floor=1&room-id=876&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "21",
//   },
//   {
//     name: text("Collaboration 13"),
//     location: [
//       {
//         content: "Tech M177",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M177&room-floor=1&room-id=877&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "40",
//   },
//   //
//   // TECH: SECOND FLOOR
//   //
//   {
//     name: text("Collaboration 14"),
//     location: [
//       {
//         content: "Tech F280",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=F280&room-floor=2&room-id=1107&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "24",
//   },
//   {
//     name: text("Collaboration 15"),
//     location: [
//       {
//         content: "Tech F281",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=F281&room-floor=2&room-id=1108&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "28",
//   },
//   {
//     name: text("Collaboration 16"),
//     location: [
//       {
//         content: "Tech L211",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L211&room-floor=2&room-id=792&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "168",
//   },
//   {
//     name: text("Collaboration 17"),
//     location: [
//       {
//         content: "Tech L221",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L221&room-floor=2&room-id=796&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "43",
//   },
//   {
//     name: text("Collaboration 18"),
//     location: [
//       {
//         content: "Tech L251",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L251&room-floor=2&room-id=800&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "55",
//   },
//   //
//   // TECH: THIRD FLOOR
//   //
//   {
//     name: text("Collaboration 19"),
//     location: [
//       {
//         content: "Tech M338",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=M338&room-floor=3&room-id=933&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "TBD",
//   },
//   {
//     name: text("Collaboration 20"),
//     location: [
//       {
//         content: "Tech L160",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L160&room-floor=1&room-id=786&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "30",
//   },
//   {
//     name: text("Collaboration 21"),
//     location: [
//       {
//         content: "Tech L168",
//         href: "https://www.mccormick.northwestern.edu/contact/tech-room-finder-map.php?id=L168&room-floor=1&room-id=786&room-ingress=",
//       },
//     ],
//     description: "Collaboration Space",
//     capacity: "25",
//   },
// ];
