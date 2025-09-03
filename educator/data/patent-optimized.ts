export const PATENT_OPTIMIZED = [
  {
    id: 1,
    priority: 5,
    featured: true,
    title: "A System for Silent Horn through multi laser beam",
    description:
      "In the present invention the concept of silent horn is given. The theory suggests that the transmission of horn sound silently via using laser beams which can be initiated by the multi laser strip. At the receiver end the signals from transmitter will be captured by same laser strip and where buzzer will be used to detect the laser rays into sound inside cars. This scenario will help to reduce noise pollution and will also helps in aid to the impairment of animals caused due to this noise.",
    image: "silent-horn-multi-laser-beam_hpzx4s",
    number: "202111055426",
    year: "2021",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
  {
    id: 2,
    priority: 5,
    featured: true,
    title: "A Smart Portable Extension Board with Load Alert System",
    description:
      "The present invention the said cord has a temperature sensor (1) connected to the wiring, buzzer (2) for informing overload, LED indicator (3) for red and green light, switch (4); sockets in extension cord (5), cable plug (6), wire connected (7) with temperature sensor and an automatic relay (8) for cutting of the circuit. The threshold of temperature is automatically calculated based on wire thickness.",
    image: "smart-portable-extension-board_tbdg5v",
    number: "202111054423",
    year: "2020",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
  {
    id: 3,
    priority: 5,
    featured: true,
    title: "A Smart Robot with Antidrowning System",
    description:
      "A UV sanitization racket designed for automatic operation to disinfect surfaces quickly and efficiently using UV-C light.",
    image: "smart-robot_zjkqhc",
    number: "202111054700",
    year: "2020",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
  {
    id: 4,
    priority: 5,
    featured: true,
    title: "Internet of Things Based Humidifier",
    description:
      "Disclosed is an Internet of things (IoT) based humidifier (102) for ensuring an optimum level of moisture in a premise, the humidifier (102) comprising a sensor (112) configured to sense signals representing moisture level; a plurality of diffusers (114a-114n) configured to diffuse a predefined number of sprays; a communication unit (116) configured to communicate with a user device (104) using internet of things (IoT); a processing unit (120) connected to the sensor (112), the plurality of diffusers (114a-114n), the communication unit (116), the processing unit (120) is configured to receive the sensed signals representing the moisture level from the sensor (112); determine the moisture level in the premise based on the received sensed signals; generate an activation signal when the determined moisture level in the premise is below a predefined level stored in a memory (118); activate the plurality of diffusers (114a-114n) based on the generated activation signal.",
    image: "internet-of-things_k4y5cp",
    number: "202211032449",
    year: "2022",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
  {
    id: 5,
    priority: 5,
    featured: true,
    title:
      "A customised add-on device for hand wash dispensing units for better hygiene.",
    description:
      "A UV sanitization racket designed for automatic operation to disinfect surfaces quickly and efficiently using UV-C light.",
    image: "hand-wash_lwj6q5",
    number: "420849",
    year: "2023",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
  {
    id: 6,
    priority: 5,
    featured: true,
    title: "An automatic UV Racket for Sanitisation",
    description:
      "A UV sanitization racket designed for automatic operation to disinfect surfaces quickly and efficiently using UV-C light.",
    image: "south-africa_anihh4",
    number: "2020104054",
    year: "2023",
    status: "Granted",
    category: "Health & Safety",
    url: "",
  },
];

export interface PatentOptimized {
  id: number;
  title: string;
  description: string;
  image: string; // Now contains Cloudinary public ID instead of full URL
  url: string;
  priority: number;
  featured: boolean;
  number: string;
  year: string;
  status: string;
  category: string;
}
