export const LOGOS = [
  {
    id: "logo-1",
    description: "Final Take",
    image: "final-take_grviqs",
    className: "h-24 w-auto",
  },
  {
    id: "logo-2",
    description: "Topmate",
    image: "topmate_bx005n",
    className: "h-24 w-auto",
  },
  {
    id: "logo-3",
    description: "Chhatra Sansad India",
    image: "chhatra-sansad_cvthi1",
    className: "h-24 w-auto",
  },
  {
    id: "logo-4",
    description: "Internnation",
    image: "internnation_h2fpt3",
    className: "h-24 w-auto",
  },
  {
    id: "logo-5",
    description: "Indian Army HQ 11 Corps",
    image: "xi-corps_ndvfow",
    className: "h-24 w-auto",
  },
  {
    id: "logo-6",
    description: "Lovely Professional University",
    image: "lpu_s9uxgb",
    className: "h-24 w-auto",
  },
  {
    id: "logo-7",
    description: "Smart India Hackathon",
    image: "sih_ifzwy8",
    className: "h-24 w-auto",
  },
  {
    id: "logo-8",
    description: "Association of Indian Universities",
    image: "aiu_uvfst2",
    className: "h-24 w-auto",
  },
  {
    id: "logo-9",
    description: "Wissen",
    image: "wissen_1_iwhdub",
    className: "h-24 w-auto",
  },
  {
    id: "logo-10",
    description: "Saint John's Academy",
    image: "saint-johns-academy_lglmb7",
    className: "h-24 w-auto",
  },
];

export interface Logo {
  id: string;
  description: string;
  image: string; // Now contains Cloudinary public ID instead of full URL
  className?: string;
}
