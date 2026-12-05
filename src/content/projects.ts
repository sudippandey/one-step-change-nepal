import type { Project } from "./types";

const womenProgram =
  "Part of our Women Empowerment Through Skill Development in Rural Communities programme: skill-development and vocational training that helps women build practical skills, pursue self-employment and become financially independent.";
const support =
  "Organised by One Step for Change with financial support from Bagmati Province Government, in coordination with Benighat Rorang Rural Municipality, Ward No. 03.";

const images = {
  // This is a general schoolchildren photo; it is not a documented distribution-day photo.
  sweaterStudents: "/images/kids.jpeg",
  beautyGroup: "/images/beauty%20aprlor02.jpeg",
  beautyTraining: "/images/beauty%20aprlor%20222.jpeg",
  beautyPractice: "/images/beauty%20parlor%20333.jpeg",
  beautyGroupWide: "/images/beauty%20parlor.jpeg",
  beautyGroupClose: "/images/veauty%20parlor1.jpeg",
  cleanerPractice: "/images/harpic%20phelor.jpeg",
  cleanerBottling: "/images/harpic%20phelor00.jpeg",
  cleanerProducts: "/images/harpic%20phelor.jpeg.jpeg",
};

// Only verified, published projects appear on the website.
export const projects: Project[] = [
  {
    slug: "sweater-and-stationery-distribution",
    title: "Sweater and Stationery Distribution Program",
    publishStatus: "published",
    coverImageUrl: images.sweaterStudents,
    shortDescription:
      "Warm sweaters and essential stationery for approximately 50 students at Lalit Kalyan Basic School, Bholdhoka-9, Lalitpur.",
    category: "Education & Child Welfare",
    location: "Bholdhoka-9, Lalitpur, Nepal",
    school: "Lalit Kalyan Basic School",
    beneficiaries: { approximate: true, count: 50, group: "students" },
    frequency: "Annually in multiple locations",
    status: "completed",
    fullDescription:
      "Our organization conducted a Sweater and Stationery Distribution Program at Lalit Kalyan Basic School, Bholdhoka-9, Lalitpur, supporting approximately 50 students from financially disadvantaged families. The program provided warm sweaters and essential stationery materials to help students stay comfortable and continue their education without worrying about basic school supplies.\n\nThis initiative is part of our ongoing annual effort to support needy students in different communities.",
    gallery: [
      {
        url: images.sweaterStudents,
        caption: "Schoolchildren in uniform.",
      },
    ],
    featured: true,
  },
  {
    slug: "beauty-parlour-training",
    title: "Beauty Parlour Training Program",
    publishStatus: "published",
    coverImageUrl: images.beautyGroup,
    shortDescription:
      "Practical beauty parlour and personal care training for 30 women in Benighat Rorang Rural Municipality, Ward No. 03.",
    category: "Women Empowerment & Skill Development",
    location: "Benighat Rorang Rural Municipality, Ward No. 03",
    beneficiaries: { approximate: false, count: 30, group: "women" },
    status: "completed",
    fullDescription: `${support} This training program equipped 30 women with practical beauty parlour and personal care skills. The initiative aimed to encourage self-employment, develop professional skills, and create opportunities for women to generate their own income.\n\n${womenProgram}`,
    gallery: [
      { url: images.beautyGroup, caption: "Participants with their certificates at the closing programme." },
      { url: images.beautyTraining, caption: "Participants gathered during a training session." },
      { url: images.beautyPractice, caption: "Participants attending a practical training session." },
      { url: images.beautyGroupWide, caption: "Participants and organisers at the programme closing." },
      { url: images.beautyGroupClose, caption: "Participants displaying their training certificates." },
    ],
    featured: true,
  },
  {
    slug: "harpic-and-phenyl-making-training",
    title: "Harpic and Phenyl Making Training",
    publishStatus: "published",
    coverImageUrl: images.cleanerPractice,
    shortDescription:
      "A one-week training teaching rural women to produce household cleaning products, including toilet cleaner and phenyl.",
    category: "Women Empowerment & Skill Development",
    location: "Benighat Rorang Rural Municipality, Ward No. 03",
    status: "completed",
    fullDescription: `${support} This one-week training program focused on teaching women how to produce household cleaning products, including toilet cleaner and phenyl. The initiative aimed to develop practical production skills and encourage small-scale entrepreneurship and income-generating opportunities among rural women.\n\n${womenProgram}`,
    gallery: [
      { url: images.cleanerPractice, caption: "Participants mixing cleaning products during practical training." },
      { url: images.cleanerBottling, caption: "Participants practising the bottling process." },
      { url: images.cleanerProducts, caption: "Finished cleaning products prepared during the training." },
    ],
    featured: true,
  },
];
