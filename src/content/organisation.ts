import type { Organisation } from "./types";

// Verified facts only. Unpublished blocks stay hidden on the site until real content is provided.
export const organisation: Organisation = {
  name: "One Step for Change",
  established: 2019,
  location: "Sirutar, Bhaktapur, Nepal",
  heroHeadline: "Every Change Begins With One Step.",
  heroDescription:
    "One Step at a Time. Together, We Create Change. Meaningful progress begins with small actions, shared responsibility and people willing to make a difference.",
  motto: "One Step at a Time. Together, We Create Change.",
  philosophy:
    "We believe that meaningful change does not happen overnight. It begins with small actions, shared responsibility and the willingness to make a difference. A single step may seem small, but when individuals come together with a common purpose, those steps can create lasting progress.",
  background: { published: false, title: "Our Background", body: "" },
  whoWeAre: { published: false, title: "Who We Are", body: "" },
  mission: {
    published: true,
    title: "Our Mission",
    body: "To encourage meaningful social change by working alongside individuals and communities, identifying shared challenges, supporting local initiatives and creating opportunities for people to participate in their own development.",
  },
  vision: {
    published: true,
    title: "Our Vision",
    body: "To build an inclusive and empowered society where every individual has the opportunity to grow, every community has the ability to thrive, and positive change creates a better future for generations to come.",
  },
  objectives: { published: false, items: [] },
  coreValues: {
    published: true,
    items: [
      { title: "Community First" },
      { title: "Collaboration" },
      { title: "Inclusion and Equality" },
      { title: "Integrity and Accountability" },
      { title: "Sustainability" },
      { title: "Initiative and Innovation" },
    ],
  },
  focusAreas: {
    published: true,
    provisional: true,
    items: [
      { title: "Education" },
      { title: "Youth Development" },
      { title: "Environment" },
      { title: "Community Development" },
    ],
  },
  impactStats: { published: false, items: [] },
  leadership: { published: false, members: [] },
  contact: {},
  social: [],
};
