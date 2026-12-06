import type { Project } from "./types";
import groupAsset from "@/assets/school-distribution-group.jpeg.asset.json";
import courtyardAsset from "@/assets/school-distribution-courtyard.jpeg.asset.json";
import studentsAsset from "@/assets/school-distribution-students.jpeg.asset.json";

// Managed assets need their public Lovable origin on external hosts such as Vercel.
// This origin serves asset requests publicly, without publishing the website itself.
const assetOrigin = "https://id-preview--7684b9bc-3441-4911-a10d-4000a9cc42b6.lovable.app";
const groupPhoto = {
  url: new URL(groupAsset.url, assetOrigin).href,
};
const courtyardPhoto = {
  url: new URL(courtyardAsset.url, assetOrigin).href,
};
const studentsPhoto = {
  url: new URL(studentsAsset.url, assetOrigin).href,
};
const beautyGroup = { url: "/images/beauty-parlour-1.jpeg" };
const beauty2 = { url: "/images/beauty-parlour-2.jpeg" };
const beauty3 = { url: "/images/beauty-parlour-3.jpeg" };
const cleaner1 = { url: "/images/cleaner-making-1.jpeg" };
const cleaner2 = { url: "/images/cleaner-making-2.jpeg" };
const cleaner3 = { url: "/images/cleaner-making-3.jpeg" };

const womenProgram =
  "Part of our Women Empowerment Through Skill Development in Rural Communities programme: skill-development and vocational training that helps women build practical skills, pursue self-employment and become financially independent.";
const support =
  "Organised by One Step for Change with financial support from Bagmati Province Government, in coordination with Benighat Rorang Rural Municipality, Ward No. 03.";

// Only verified, published projects appear on the website.
export const projects: Project[] = [
  {
    slug: "sweater-and-stationery-distribution",
    title: "Sweater and Stationery Distribution Program",
    publishStatus: "published",
    coverImageUrl: groupPhoto.url,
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
        url: groupPhoto.url,
        caption: "Students and adults gathered for the Sweater and Stationery Distribution Program.",
      },
      {
        url: courtyardPhoto.url,
        caption: "Students with stationery materials in the school courtyard.",
      },
      {
        url: studentsPhoto.url,
        caption: "Students holding their stationery materials at Lalit Kalyan Basic School.",
      },
    ],
    featured: true,
  },
  {
    slug: "beauty-parlour-training",
    title: "Beauty Parlour Training Program",
    publishStatus: "published",
    coverImageUrl: beautyGroup.url,
    shortDescription:
      "Practical beauty parlour and personal care training for 30 women in Benighat Rorang Rural Municipality, Ward No. 03.",
    category: "Women Empowerment & Skill Development",
    location: "Benighat Rorang Rural Municipality, Ward No. 03",
    beneficiaries: { approximate: false, count: 30, group: "women" },
    status: "completed",
    fullDescription: `${support} This training program equipped 30 women with practical beauty parlour and personal care skills. The initiative aimed to encourage self-employment, develop professional skills, and create opportunities for women to generate their own income.\n\n${womenProgram}`,
    gallery: [
      { url: beautyGroup.url, caption: "Participants with their certificates at the closing programme." },
      { url: beauty2.url },
      { url: beauty3.url },
    ],
    featured: true,
  },
  {
    slug: "harpic-and-phenyl-making-training",
    title: "Harpic and Phenyl Making Training",
    publishStatus: "published",
    coverImageUrl: cleaner1.url,
    shortDescription:
      "A one-week training teaching rural women to produce household cleaning products, including toilet cleaner and phenyl.",
    category: "Women Empowerment & Skill Development",
    location: "Benighat Rorang Rural Municipality, Ward No. 03",
    status: "completed",
    fullDescription: `${support} This one-week training program focused on teaching women how to produce household cleaning products, including toilet cleaner and phenyl. The initiative aimed to develop practical production skills and encourage small-scale entrepreneurship and income-generating opportunities among rural women.\n\n${womenProgram}`,
    gallery: [
      { url: cleaner1.url, caption: "Participants practising bottling cleaning products." },
      { url: cleaner2.url },
      { url: cleaner3.url },
    ],
    featured: true,
  },
];
