import type { Project } from "./types";
import groupPhoto from "@/assets/sweater-stationery-group.jpeg.asset.json";
import courtyardPhoto from "@/assets/sweater-stationery-courtyard.jpeg.asset.json";
import studentsPhoto from "@/assets/sweater-stationery-students.jpeg.asset.json";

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
];
