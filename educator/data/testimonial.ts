import { TestimonialItem } from "@/types";

export type { TestimonialItem };

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    public: true,
    priority: 1,
    featured: true,
    name: "Iti Bhardwaj",
    role: "Assistant Professor, Lovely Professional University",
    content:
      "Yashaswee Kesharwani stands out as an exceptional talent, consistently delivering academic excellence and showcasing impressive industry knowledge. His diligence, passion for learning, and dedication make him a highly promising professional. I confidently predict he'll excel in his career, drive significant impact, and achieve outstanding success. A valuable asset to any organization or field.",
    rating: 5,
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757175225/iti_bharadwaj_zlvt4v.png",
    type: "text",
    profile: "https://www.linkedin.com/in/iti-bhardwaj",
  },
  {
    id: "testimonial-2",
    public: true,
    priority: 2,
    featured: true,
    name: "Raunak Raj",
    role: "Associate Professor, Parul University",
    content:
      "I've had the pleasure of working with Yashaswee during my time at college, and I must say, he is incredibly talented and dedicated. He always showed great initiative and a positive attitude. Yashaswee is not only hardworking but also a great team player, always ready to help others and contribute to the success of any task. I have no doubt that he will continue to achieve great things, and I highly recommend him for any opportunity that comes his way.",
    rating: 5,
    image: "raunak-raj_ugakrz",
    type: "text",
    profile: "https://www.linkedin.com/in/raunakraj09/",
  },
  {
    id: "testimonial-3",
    public: true,
    priority: 3,
    featured: true,
    name: "Arya Kesarwani",
    role: "Upcoming SWE Infosys",
    content:
      "I've had the privilege of collaborating with Yashaswee on multiple hackathons, and I can confidently say he is a highly creative and hardworking individual. He always brings fresh ideas to the table and has a strong analytical mindset that helps in solving complex problems. What truly stands out about Yashaswee is his resilience—he never gets disheartened by setbacks and instead treats every experience as an opportunity to learn and grow. He's an excellent team player, always open to listening, sharing perspectives, and implementing innovative solutions. Working with him has been an inspiring experience, and I believe he has the potential to achieve remarkable success in whatever he pursues.",
    rating: 5,
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1757175223/arya-kesarwani_oyjxe2.png",
    type: "text",
    profile: "https://www.linkedin.com/in/arya-kesarwani/",
  },
];
