import type { Organisation } from "./types";

// Published organisational copy is based on the information currently available.
// Details that still need confirmation (such as objectives, leadership and impact figures)
// remain unpublished until the organisation supplies verified information.
export const organisation: Organisation = {
  name: "One Step for Change",
  established: 2019,
  location: "Sirutar, Bhaktapur, Nepal",
  heroHeadline: "Every Change Begins With One Step.",
  heroDescription:
    "Meaningful change begins with small actions, shared responsibility and people willing to make a difference. Together, we can take practical steps towards stronger communities and a better future.",
  motto: "One Step at a Time. Together, We Create Change.",
  philosophy:
    "We believe that meaningful change does not happen overnight. It begins with small actions, shared responsibility and the willingness to make a difference. A single step may seem small, but when individuals come together with a common purpose, those steps can create lasting progress.",
  background: {
    published: true,
    title: "Our Background",
    body:
      "One Step for Change was established in 2019 with a belief that meaningful social progress should reach communities everywhere, including rural areas where people can face barriers to opportunities and resources. The organisation aims to contribute to positive change by encouraging community participation and supporting practical initiatives shaped around people's needs.\n\nIts recorded initiatives include educational support for students and practical skills-development training for women. These activities reflect an approach centred on opportunity, learning and collective effort. As the organisation continues to grow, it aims to build on this foundation by working with communities and partners on locally relevant initiatives.",
  },
  whoWeAre: {
    published: true,
    title: "Who We Are",
    body:
      "One Step for Change is a Nepal-based non-profit organisation established in 2019 and based in Sirutar, Bhaktapur. We believe that positive social change grows when people have opportunities to participate, develop practical skills and work together to address shared challenges. Through community-oriented initiatives, educational support and skills-development activities, we aim to contribute to more inclusive and resilient communities.",
  },
  mission: {
    published: true,
    title: "Our Mission",
    body:
      "To encourage meaningful social change by working alongside individuals and communities, understanding shared challenges, supporting local initiatives and creating opportunities for people to participate in their own development.",
  },
  vision: {
    published: true,
    title: "Our Vision",
    body:
      "An inclusive and empowered society where every individual has opportunities to grow, every community can thrive, and collective efforts contribute to a better future for generations to come.",
  },
  objectives: { published: false, items: [] },
  coreValues: {
    published: true,
    items: [
      {
        title: "Community First",
        description:
          "We listen to communities and recognise their needs, experiences and priorities.",
      },
      {
        title: "Collaboration",
        description:
          "We believe progress is stronger when individuals, communities and organisations work together.",
      },
      {
        title: "Inclusion and Equality",
        description:
          "We value dignity, respect and equal opportunities for people from different backgrounds.",
      },
      {
        title: "Integrity and Accountability",
        description:
          "We aim to act honestly, communicate responsibly and remain accountable for our work.",
      },
      {
        title: "Sustainability",
        description:
          "We encourage thoughtful initiatives that can contribute to lasting positive change.",
      },
      {
        title: "Initiative and Innovation",
        description:
          "We welcome practical ideas and encourage people to take meaningful action.",
      },
    ],
  },
  focusAreas: {
    published: true,
    provisional: true,
    items: [
      {
        title: "Education",
        description:
          "Encouraging learning opportunities and supporting students through community-oriented educational initiatives.",
      },
      {
        title: "Youth Development",
        description:
          "Encouraging young people to build skills, take initiative and contribute positively to their communities.",
      },
      {
        title: "Environment",
        description:
          "Promoting environmental awareness and responsible action that supports healthier communities.",
      },
      {
        title: "Community Development",
        description:
          "Supporting local participation, cooperation and practical initiatives shaped around community needs.",
      },
    ],
  },
  impactStats: { published: false, items: [] },
  leadership: { published: false, members: [] },
  contact: {},
  social: [],
};
