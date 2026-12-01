import type { Organisation } from "./types";

// Verified facts only. Unpublished blocks stay hidden on the site until real content is provided.
export const organisation: Organisation = {
  name: "One Step for Change",
  established: 2019,
  location: "Sirutar, Bhaktapur, Nepal",
  heroHeadline: "Small steps, taken together, create lasting change.",
  heroDescription:
    "One Step for Change is a non-governmental organisation based in Sirutar, Bhaktapur, working in Nepal since 2019.",
  background: { published: false, title: "Our Background", body: "" },
  whoWeAre: { published: false, title: "Who We Are", body: "" },
  mission: { published: false, title: "Our Mission", body: "" },
  vision: { published: false, title: "Our Vision", body: "" },
  objectives: { published: false, items: [] },
  coreValues: { published: false, items: [] },
  focusAreas: { published: false, items: [] },
  impactStats: { published: false, items: [] },
  leadership: { published: false, members: [] },
  contact: {},
  social: [],
};
