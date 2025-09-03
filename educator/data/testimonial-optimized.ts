export const TESTIMONIAL_OPTIMIZED = [
  {
    id: 1,
    featured: true,
    name: "Yashaswee Kesharwani",
    role: "Student, Lovely Professional University",
    content:
      "Ruhul Sir's mentorship has been a game-changer in my academic journey. Under his guidance, I had the opportunity to participate and win in multiple national and international competitions. His strategic thinking and constant encouragement kept our team focused and confident.",
    rating: 5,
    image: "yashaswee-obbbgr_zbueuh",
    type: "text",
  },
  {
    id: 2,
    featured: true,
    name: "Bhanu Mahesh",
    role: "Student, Lovely Professional University",
    content:
      "Working with Ruhul Sir opened doors I never thought possible. He mentored me through my project proposal and helped secure funding for it. His insights, especially in aligning ideas with real-world impact, made the project a huge success.",
    rating: 5,
    image: "bhanu_tl2zqq",
    type: "text",
  },
  {
    id: 3,
    featured: true,
    name: "Smita Rani Satapathy",
    role: "Student, Lovely Professional University",
    content:
      "Ruhul Sir's guidance has truly transformed my learning experience. With his support, I was able to take part in several prestigious competitions at both national and international levels and achieve remarkable success.",
    rating: 5,
    image: "smita_vvlocu",
    type: "text",
  },
  {
    id: 4,
    featured: true,
    name: "Manasa Murarisetty",
    role: "Student, Lovely Professional University",
    content:
      "Ruhul Sir's support was pivotal in helping me secure project funding. From ideation to execution, he was there at every step. His feedback was practical, constructive, and always pushed me to do better. I'm grateful for his trust and mentorship.",
    rating: 5,
    image: "mansa_acb3rz",
    type: "text",
  },
  {
    id: 5,
    featured: true,
    name: "Manish Kumar Veliboina",
    role: "Student, Lovely Professional University",
    content:
      "Being mentored by Ruhul Sir has been one of the highlights of my university life. His leadership helped our team achieve recognition in prestigious competitions. He always believed in our potential, even when we doubted ourselves.",
    rating: 5,
    image: "manish_tlc2x7",
    type: "text",
  },
];

export interface TestimonialItemOptimized {
  id: number;
  featured: boolean;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string; // Now contains Cloudinary public ID instead of full URL
  type: string;
}
