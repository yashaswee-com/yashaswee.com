export const PARTNERSHIPS = [
  {
    id: 1,
    featured: true,
    title: "Indigenous Elbow Replacement Implants",
    description:
      "A collaborative initiative between AIIMS Delhi and IIT Delhi to develop cost-effective, patient-specific titanium elbow implants, aiming to enhance accessibility and fit for Indian patients.",
    organization: "AIIMS Delhi & IIT Delhi",
    icon: "aiims_ikmrb2",
    duration: "2023",
    type: "Medical Devices Innovation",
    outcomes: [
      "Development of titanium elbow implants tailored for Indian anatomy",
      "Clinical trials approved by the Indian Council of Medical Research",
      "Projected cost reduction from ₹1.5 lakh to ₹25,000",
      "Patents filed for the implant design",
    ],
  },
  {
    id: 2,
    featured: true,
    title: "BAND Saw Machine for Fitness Equipment",
    description:
      "An industry-academic collaboration with Impact Engineers Pvt. Ltd. to design and manufacture high-precision BAND Saw Machines, enhancing the fabrication process of fitness equipment.",
    organization: "Impact Engineers Pvt. Ltd.",
    icon: "impact_uvqyhn",
    duration: "2023",
    type: "Industrial Manufacturing",
    outcomes: [
      "Design and development of high-precision BAND Saw Machines",
      "Improved efficiency in fitness equipment fabrication",
      "Strengthened industry-academic collaboration",
    ],
  },
  {
    id: 3,
    featured: true,
    title: "Reckoner: AI-Based Forge Counting Device",
    description:
      "Deployment of 'Reckoner', an AI-powered system developed by LPU students and researchers, at Victor Tools Pvt. Ltd. to automate and enhance the accuracy of forge item counting on industrial shop floors.",
    organization: "Victor Tools Pvt. Ltd.",
    icon: "victor_wwxnvv",
    duration: "2024",
    type: "AI in Manufacturing",
    outcomes: [
      "Implementation of real-time AI-powered forge counting system",
      "Enhanced productivity and accuracy in industrial operations",
      "Utilization of Deep Neural Networks for object detection",
      "Successful industry-academic collaboration",
    ],
  },
  {
    id: 4,
    featured: true,
    title: "Defense Innovation Collaboration",
    description:
      "Collaborated with HQ 11 of the Indian Army to contribute technical expertise in drones, robotics, and defense system upgrades. The team was felicitated by Lt. General Ajay Chandpuria, AVSM, VSM, for their impactful innovations and national service.",
    organization: "Indian Army HQ 11",
    icon: "xi-corps_ndvfow",
    duration: "2025",
    type: "Defense Research & Innovation",
    outcomes: [
      "Development of advanced drones and VTOL systems for defense applications",
      "Robotics and automation solutions to support military operations",
      "Upgradation of existing defense technologies with innovative approaches",
      "National recognition by Lt. General Ajay Chandpuria, AVSM, VSM",
      "Strengthened academia-defense collaboration fostering student innovation",
    ],
  },
];

export interface Partnership {
  id: number;
  featured: boolean;
  title: string;
  description: string;
  organization: string;
  icon: string;
  duration: string;
  type: string;
  outcomes: string[];
}
