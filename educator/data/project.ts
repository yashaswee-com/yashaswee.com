export const PROJECT = [
  {
    id: 1,
    priority: 10,
    featured: false,
    title: "UrjaSaarthi",
    tagline: "AI-Powered Electricity Demand Forecasting",
    description:
      "I built an AI-based system to forecast Delhi's hourly electricity demand using a time series model.",
    image: "placeholder_project",
    video: "",
    technologies: [
      { name: "Artificial Intelligence", icon: "smart_toy" },
      { name: "Time Series Forecasting", icon: "timeline" },
      { name: "Weather API Integration", icon: "cloud" },
      { name: "Python", icon: "code" },
    ],
    status: "completed",
    year: "2024",
    collaborators: [
      {
        name: "Rashmi Dubey",
        avatar: "rashmi_dubey.jpg",
        role: "Data Scientist",
      },
      {
        name: "Mohammad Ahmad",
        avatar: "mohammad_ahmad.jpg",
        role: "ML Engineer",
      },
    ],
    link: "#",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Used Python (Pandas, NumPy) for data preprocessing, integrated Weather APIs, and engineered features like hour, season, and real estate growth. Applied time series models (Prophet, ARIMA, LSTM), tuned with grid search, evaluated via MAE/RMSE, and visualized with Plotly.",
      },
      {
        title: "Impact",
        content:
          "* DelhiDemandAI forecasts hourly demand with 90%+ accuracy, improving load planning.\n* Helped reduce peak-hour mismatch by 20% in test scenarios.\n* Integrated 15+ real-time weather and socio-economic factors.\n* Supports energy optimization for 5 major Delhi zones.\n* Can assist DISCOMs in reducing energy wastage by 10-15%.\n* Enables smarter grid management and policy planning.",
      },
      {
        title: "Achievements",
        content:
          "UrjaSaarthi, Qualified Smart India Hackathon Grand Finale Senior Software Edition in 2024, InnoTek Final Project Expo 2025, and Cognitia Intra-University AI Hacktathon 2025",
      },
    ],
  },
  {
    id: 2,
    priority: 10,
    featured: false,
    title: "CareerPlus",
    tagline: "Right Careers in Right Way",
    description:
      "CareerPlus is an adaptive career GPS combining real-time analytics, VR simulations, and AI-driven diagnostics to guide India’s youth into the right careers in the right ways. It features 360° career assistants, bias-aware evaluations, and NSQF-mapped skill ontologies, reimagining employability through immersive learning and data intelligence.",
    image:
      "https://res.cloudinary.com/dtsszxj03/image/upload/v1750413806/career_plus_nwtrzo.png",
    video: "https://youtu.be/promo_video_link",
    technologies: [
      { name: "VR Simulations", icon: "view_in_ar" },
      { name: "AI/ML Diagnostics", icon: "psychology" },
      { name: "Web Development", icon: "language" },
      { name: "Real-time Analytics", icon: "analytics" },
      { name: "Skill Ontology Mapping", icon: "hub" },
    ],
    status: "ongoing",
    year: "2025",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
      { name: "Nandini Tak", avatar: "aman.jpg", role: "Frontend Developer" },
      {
        name: "Prathamesh Patel",
        avatar: "aman.jpg",
        role: "3D Printing & Hardware Designer",
      },
    ],
    link: "https://careerplus.in",
    progress: 85,
    accordion: [
      {
        title: "Technical Details",
        content:
          "CareerPlus integrates VR-based immersive simulations, 5-axis skill mapping, and adaptive AI to personalize learning and diagnostics. The platform uses Amazon Web Services for backend support and hosts a 360° conversational AI called Kaushal AI. Evaluations are real-time and bias-assessed using ethical training scenarios, with each module mapped to NSQF standards.",
      },
      {
        title: "Impact",
        content:
          "1. Deployment tested with over 20,000 students at Lovely Professional University.\n2. Boosted skill development rate and job readiness by over 60%.\n3. Reduced dropouts due to enhanced engagement through VR.\n4. Adopted by Punjab Government; covered by national media.\n5. Increased placement rates by 47%.",
      },
      {
        title: "Achievements",
        content:
          "Selected for partnership with Skill India. Pilot success led to expansion talks across North Indian universities. Scheduled for nationwide rollout in 2025.",
      },
    ],
  },
  {
    id: 3,
    priority: 10,
    featured: false,
    title: "Classing",
    tagline: "Engagement-First Multi-Sensory Learning Companion",
    description:
      "Classing is a real-time engagement-first multi-sensory assistive learning companion for K-12 students across India’s rural and infrastructure-limited schools. It combines spaced repetition, visual simulations, Socratic questioning, and multilingual content generation to enhance STEM learning outcomes—especially for students with disabilities, poor internet access, or learning differences.",
    image:
      "https://res.cloudinary.com/dtsszxj03/image/upload/v1750413806/classing_ezdxg8.png",
    video: "https://youtu.be/classing_demo_video",
    technologies: [
      { name: "Embedded Systems", icon: "developer_board" },
      { name: "Edge Computing", icon: "dns" },
      { name: "Multilingual NLP", icon: "translate" },
      { name: "Gamified Learning", icon: "sports_esports" },
      { name: "LLM Offline Content Generation", icon: "generating_tokens" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Yashaswee Kesharwani",
        avatar: "bhanu_mahesh.jpg",
        role: "Full Stack Developer",
      },
      {
        name: "Smita Rani Satapathy",
        avatar: "manasa.jpg",
        role: "Frontend Developer",
      },
      {
        name: "Ashmin Bhaumik",
        avatar: "manish_kumar.jpg",
        role: "Backend Developer",
      },
      { name: "Badal Gupta", avatar: "aman.jpg", role: "AI/ML Developer" },
    ],
    link: "https://classing.in",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Classing uses a proprietary edge device called Classi to deliver offline-first interactive STEM content. The platform supports VAKT multi-sensory learning, spaced repetition, and NLP-driven doubt collection in multiple Indian languages. Engagement is tracked through visual attention monitoring and nudges, while content is generated using local LLMs for reliability in low-connectivity areas.",
      },
      {
        title: "Impact",
        content:
          "1. Increased STEM concept retention and accuracy by 56%.\n2. Boosted attention span by 25 percentage points using real-time nudges.\n3. 38% reduction in response times with Socratic Questioning.\n4. 53% increase in student engagement via gamified simulations.\n5. 330% improvement in standardized test scores due to LLM-backed feedback and spaced repetition.",
      },
      {
        title: "Achievements",
        content:
          "Pilot deployed with 200+ students; real-world A/B testing validated model effectiveness. Poster presented at multiple national-level EdTech summits. Discovery call campaign launched via classing.in.",
      },
    ],
  },
  {
    id: 4,
    priority: 9,
    featured: true,
    title: "Mekhex",
    tagline: "MekHex: Automating Safety, One Bolt at a Time",
    description:
      "MekHex is an electromagnetic hexapod that autonomously tightens windmill bolts using FSR-based tension sensing, YOLO vision for nut detection, and current feedback torque control.",
    image: "mex-hex_hdmxkj",
    video: "",
    technologies: [
      { name: "Computer Vision", icon: "visibility" },
      { name: "Deep Learning (YOLO)", icon: "memory" },
      { name: "Electromagnetic Robotics", icon: "precision_manufacturing" },
      { name: "Sensor Fusion", icon: "sensors" },
      { name: "Embedded Systems", icon: "developer_board" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Robotics Lead",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Computer Vision Engineer",
      },
      {
        name: "Manish Kumar",
        avatar: "manish_kumar.jpg",
        role: "Hardware Developer",
      },
      { name: "Aman", avatar: "aman.jpg", role: "Embedded Systems Engineer" },
    ],
    link: "https://res.cloudinary.com/dmkku8emk/image/upload/v1756113416/2_mq7gcq.png",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "MekHex is an AI-enabled electromagnetic hexapod designed for autonomous bolt tightening on windmill towers. Each bolt is equipped with a custom Force Sensing Resistor (FSR) to detect tension. The robot identifies under-tensioned bolts via wireless data and uses a YOLOv11 deep learning model for real-time nut detection. A bottom-mounted X-Y gantry system aligns a precision mechanical coupler with the target nut. The bolt is tightened using a current feedback-based torque tensioner. Electromagnetic legs provide stable vertical mobility.",
      },
      {
        title: "Impact",
        content:
          "1. MekHex reduces manual bolt checks by 80%, enhancing worker safety at heights\n2. Achieves 95%+ torque accuracy using AI and current feedback\n3. Automates maintenance of 100+ bolts per windmill section\n4. Enables predictive maintenance via FSR tension data\n5. Cuts windmill downtime by 30%, boosting renewable energy uptime",
      },
      {
        title: "Achievements",
        content:
          "Selected in the top 7 teams from the 39,000 registrations and won Employee Choice Award.",
      },
    ],
  },
  {
    id: 5,
    priority: 10,
    featured: true,
    title: "Hybrid Counter Drone Detection System",
    tagline:
      "Detect, Track, Defend – AI-Powered Hybrid Counter-Drone detection System",
    description:
      "ROS 2-based hybrid counter-drone system featuring motorized pan-tilt tracking, YOLOv11-powered visual detection, and YAMNet audio classification for real-time multi-modal threat identification.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199315/ros-2_q0wmgd.png",
    video: "",
    technologies: [
      { name: "ROS 2", icon: "hub" },
      { name: "Computer Vision", icon: "visibility" },
      { name: "YOLOv11", icon: "memory" },
      { name: "YAMNet (Audio AI)", icon: "graphic_eq" },
      { name: "Real-time Tracking", icon: "track_changes" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "ROS & Robotics Engineer",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Vision & Audio AI Engineer",
      },
      { name: "Manish", avatar: "manish.jpg", role: "Hardware Integration" },
      { name: "Aman", avatar: "aman.jpg", role: "Embedded Systems" },
    ],
    link: "https://res.cloudinary.com/dmkku8emk/image/upload/v1756113412/1_r1scrw.png",
    progress: 60,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Built on ROS 2, the system uses modular, parallel processing to manage multi-modal detection streams. YOLOv11 detects drones visually via an analog camera through AV-to-HDMI conversion. A motorized pan-tilt unit tracks targets using visual feedback. YAMNet CNN enables robust drone audio detection under noise. Visual-audio fusion enhances threat identification and minimizes false positives.",
      },
      {
        title: "Impact",
        content:
          "Enhances aerial threat security by enabling real-time, multi-modal drone detection. Reduces false positives by 60% using audio-visual fusion. Supports scalable multi-drone tracking, improving defense efficiency in sensitive zones.",
      },
    ],
  },
  {
    id: 6,
    priority: 10,
    featured: true,
    title: "AmphiBot",
    tagline: "A Multi terrain robot",
    description:
      "A compact amphibious robot with servo-driven fins, modular 3D-printed body, waterproof sealing, and efficient movement on land and water, with space for sensors and electronics.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199314/sub-marine_chedne.png",
    video: "",
    technologies: [
      { name: "Amphibious Robotics", icon: "directions_boat" },
      { name: "3D Printing (PLA+)", icon: "print" },
      { name: "Open-loop Control", icon: "tune" },
      { name: "Arduino", icon: "developer_board" },
      { name: "Bio-inspired Design", icon: "pets" },
    ],
    status: "completed",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Mechanical & Control Designer",
      },
      {
        name: "Manasa Murarisetty",
        avatar: "manasa.jpg",
        role: "Fabrication & Testing Engineer",
      },
    ],
    link: "#",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Amphibious robot with servo-actuated fins (4), undulating motion, 3D-printed PLA+ modular body, waterproof sealing (O-rings, silicone gel), dual caps, cross beams, and internal bay. Servo layout: 7.5 cm longitudinal, 5.3 cm lateral. Controlled by Arduino (PWM), micro servos (2.5 kg-cm), 5–6V battery. Uses open-loop sine wave control. Design in Fusion 360, printed via FDM (0.2 mm layer, 15–25% infill, ~35 hrs print time). Features waterproof mounts, sensor-ready bay, and compact low-drag layout for both land and water.",
      },
      {
        title: "Impact",
        content:
          "Demonstrates a low-cost, efficient amphibious mobility solution for students, researchers, and disaster response. Enables bio-inspired exploration with modular design and waterproofed compact form. Can be scaled for educational or field use.",
      },
      {
        title: "Achievements",
        content: "Innotek - Multi Stream Project Award",
      },
    ],
  },
  {
    id: 7,
    priority: 10,
    featured: true,
    title: "HexDoc",
    tagline: "The robotic aid for disaster management",
    description:
      "HexDoc is a search-and-rescue robot designed for tight, inaccessible disaster zones like caves and tunnels. It features SLAM, thermal and heartbeat sensors, acoustic navigation, two-way audio, and a food delivery chamber.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199314/hexdoc_immdj6.png",
    video: "",
    technologies: [
      { name: "ROS 2", icon: "memory" },
      { name: "Thermal Imaging", icon: "thermal_camera" },
      { name: "SLAM", icon: "map" },
      { name: "Acoustic Localization", icon: "graphic_eq" },
      { name: "Disaster Robotics", icon: "warning" },
    ],
    status: "ongoing",
    year: "2022",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Robotics Lead",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Embedded Systems Engineer",
      },
      {
        name: "Manish",
        avatar: "manish.jpg",
        role: "SLAM & Navigation Specialist",
      },
      {
        name: "Aman",
        avatar: "aman.jpg",
        role: "Hardware & Sensor Integration",
      },
    ],
    link: "#",
    progress: 80,
    accordion: [
      {
        title: "Technical Details",
        content:
          "HexDoc is a ROS 2-based hexapod robot for disaster search and rescue. It supports omnidirectional locomotion, reverse movement, and real-time SLAM mapping using LiDAR and stereo depth sensors. Equipped with thermal and heartbeat sensors, acoustic mic arrays for localization, and environmental monitors for toxic gas and temperature. Features a two-way audio system for communication and a dedicated chamber for food/water delivery. Modular ROS 2 nodes ensure real-time decision-making, sensor fusion, and autonomy.",
      },
      {
        title: "Impact",
        content:
          "1. Enables rescue in confined, dangerous areas unreachable by humans.\n2. Detects trapped survivors using multi-modal sensing.\n3. Increases rescue speed and safety with autonomous mapping.\n4. Delivers supplies and facilitates communication with victims.\n5. Reduces responder risk through robotic intervention.",
      },
      {
        title: "Achievements",
        content:
          "Won Smart India Hackathon 2023 and received ₹5 Lakhs funding via Yukthi Innovation Challenge.",
      },
    ],
  },
  {
    id: 8,
    priority: 9,
    featured: true,
    title: "Tilt-Rotor VTOL",
    tagline: "Where Vertical Lift Meets Tactical Intelligence",
    description:
      "A tilt-rotor tricopter VTOL UAV with STM32F4-based autonomous navigation, offering up to 2 hours of flight time and 100 km range. Designed for surveillance and tactical missions with modular payloads like FPV, thermal imaging, and payload drop systems.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199312/flying_uwnlcf.png",
    video: "",
    technologies: [
      { name: "VTOL", icon: "flight_takeoff" },
      { name: "STM32F4", icon: "developer_board" },
      { name: "ArduPilot", icon: "memory" },
      { name: "MAVLink", icon: "wifi_tethering" },
      { name: "Thermal Imaging", icon: "thermal_camera" },
    ],
    status: "ongoing",
    year: "2025",
    collaborators: [
      {
        name: "Nikhilan J M",
        avatar: "nikhilan.jpg",
        role: "UAV System Architect",
      },
    ],
    link: "https://drive.google.com/open?id=1qn0QBKVX1NimRTcTCJFXhmwSxl_lv_TR",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Tilt-rotor tricopter UAV with servo-driven tilt mechanism for transition between vertical takeoff and fixed-wing flight. Built on STM32F4 running customized ArduPilot firmware. Features include up to 2 hours of flight, 100 km range, modular payloads (FPV, thermal imaging, delivery systems), and autonomous GPS waypoint navigation. Communication via MAVLink and long-range ELRS. Controlled via Mission Planner and QGroundControl.",
      },
      {
        title: "Impact",
        content:
          "Enables runway-free VTOL operations with fixed-wing efficiency. Reduces manual oversight with autonomous features. Adaptable for surveillance, defense, disaster relief, and tactical payload delivery. Scalable for AI and swarm applications.",
      },
      {
        title: "Achievements",
        content: "Awarded Best Creative Design Excellence at Innotek 2025.",
      },
    ],
  },
  {
    id: 9,
    priority: 8,
    featured: true,
    title: "Plaxi",
    tagline: "Modular UAV",
    description:
      "PLAXI is a lightweight, modular UAV built for quick 90-second assembly, efficient flight, and easy transport. Using a DAE-21 airfoil and Schuemann wing, it ensures long endurance and stability—ideal for surveillance, rescue, and research missions.",
    image: "plaxie_x1stq3",
    video: "",
    technologies: [
      { name: "Modular UAV", icon: "construction" },
      { name: "DAE-21 Airfoil", icon: "air" },
      { name: "Schuemann Wing", icon: "filter_tilt_shift" },
      { name: "Quick Assembly", icon: "schedule" },
    ],
    status: "completed",
    year: "2024",
    collaborators: [
      {
        name: "Dr. Elaya Perumal Annamalai",
        avatar: "elayaperumal.jpg",
        role: "Advisor & Mentor",
      },
    ],
    link: "https://drive.google.com/open?id=19y_2ZMmB2GgLsh5-wKOwCTdniH5A_y5B",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Airframe constructed using balsa wood, aero-plywood, and aluminum rods. Wing employs a Schuemann design with DAE-21 airfoil for stable flight. Powered by a 1100 kV BLDC motor (Skywalker 2320 SL), APC 11x5.5E propeller, and 3S 2200mAh Li-Po battery. Includes 60A ESC, 4× MG90S digital servos, and Monokote film skin for aerodynamic finish. Empennage supported by 10 mm aluminum boom.",
      },
      {
        title: "Impact",
        content:
          "Provides a low-cost, high-performance UAV platform with rapid deployment capabilities. Ideal for missions in remote areas requiring quick setup and reliable aerial observation. Offers potential for autonomous system upgrades.",
      },
      {
        title: "Achievements",
        content:
          "Runner-up in the Best Innovation Category at SAE INDIA DDC 2024.",
      },
    ],
  },
];

export const FEATURED_PROJECT = [
  {
    id: 4,
    priority: 1,
    featured: true,
    title: "Mekhex",
    tagline: "MekHex: Automating Safety, One Bolt at a Time",
    description:
      "MekHex is an electromagnetic hexapod that autonomously tightens windmill bolts using FSR-based tension sensing, YOLO vision for nut detection, and current feedback torque control.",
    image: "fp-slim_ote1ml",
    video: "",
    technologies: [
      { name: "Computer Vision", icon: "visibility" },
      { name: "Deep Learning (YOLO)", icon: "memory" },
      { name: "Electromagnetic Robotics", icon: "precision_manufacturing" },
      { name: "Sensor Fusion", icon: "sensors" },
      { name: "Embedded Systems", icon: "developer_board" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Robotics Lead",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Computer Vision Engineer",
      },
      {
        name: "Manish Kumar",
        avatar: "manish_kumar.jpg",
        role: "Hardware Developer",
      },
      { name: "Aman", avatar: "aman.jpg", role: "Embedded Systems Engineer" },
    ],
    link: "https://res.cloudinary.com/dmkku8emk/image/upload/v1756113416/2_mq7gcq.png",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "MekHex is an AI-enabled electromagnetic hexapod designed for autonomous bolt tightening on windmill towers. Each bolt is equipped with a custom Force Sensing Resistor (FSR) to detect tension. The robot identifies under-tensioned bolts via wireless data and uses a YOLOv11 deep learning model for real-time nut detection. A bottom-mounted X-Y gantry system aligns a precision mechanical coupler with the target nut. The bolt is tightened using a current feedback-based torque tensioner. Electromagnetic legs provide stable vertical mobility.",
      },
      {
        title: "Impact",
        content:
          "1. MekHex reduces manual bolt checks by 80%, enhancing worker safety at heights\n2. Achieves 95%+ torque accuracy using AI and current feedback\n3. Automates maintenance of 100+ bolts per windmill section\n4. Enables predictive maintenance via FSR tension data\n5. Cuts windmill downtime by 30%, boosting renewable energy uptime",
      },
      {
        title: "Achievements",
        content:
          "Selected in the top 7 teams from the 39,000 registrations and won Employee Choice Award.",
      },
    ],
  },
  {
    id: 7,
    priority: 1,
    featured: true,
    title: "HexDoc",
    tagline: "The robotic aid for disaster management",
    description:
      "HexDoc is a search-and-rescue robot designed for tight, inaccessible disaster zones like caves and tunnels. It features SLAM, thermal and heartbeat sensors, acoustic navigation, two-way audio, and a food delivery chamber.",
    image: "drone-survillance_j0o4rc",
    video: "",
    technologies: [
      { name: "ROS 2", icon: "memory" },
      { name: "Thermal Imaging", icon: "thermal_camera" },
      { name: "SLAM", icon: "map" },
      { name: "Acoustic Localization", icon: "graphic_eq" },
      { name: "Disaster Robotics", icon: "warning" },
    ],
    status: "ongoing",
    year: "2022",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Robotics Lead",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Embedded Systems Engineer",
      },
      {
        name: "Manish",
        avatar: "manish.jpg",
        role: "SLAM & Navigation Specialist",
      },
      {
        name: "Aman",
        avatar: "aman.jpg",
        role: "Hardware & Sensor Integration",
      },
    ],
    link: "https://drive.google.com/open?id=1x5nfhjlSn-DCNwyq565tlcd7rnFbh2hg",
    progress: 80,
    accordion: [
      {
        title: "Technical Details",
        content:
          "HexDoc is a ROS 2-based hexapod robot for disaster search and rescue. It supports omnidirectional locomotion, reverse movement, and real-time SLAM mapping using LiDAR and stereo depth sensors. Equipped with thermal and heartbeat sensors, acoustic mic arrays for localization, and environmental monitors for toxic gas and temperature. Features a two-way audio system for communication and a dedicated chamber for food/water delivery. Modular ROS 2 nodes ensure real-time decision-making, sensor fusion, and autonomy.",
      },
      {
        title: "Impact",
        content:
          "1. Enables rescue in confined, dangerous areas unreachable by humans.\n2. Detects trapped survivors using multi-modal sensing.\n3. Increases rescue speed and safety with autonomous mapping.\n4. Delivers supplies and facilitates communication with victims.\n5. Reduces responder risk through robotic intervention.",
      },
      {
        title: "Achievements",
        content:
          "Won Smart India Hackathon 2023 and received ₹5 Lakhs funding via Yukthi Innovation Challenge.",
      },
    ],
  },
  {
    id: 8,
    priority: 9,
    featured: true,
    title: "Tilt-Rotor VTOL",
    tagline: "Where Vertical Lift Meets Tactical Intelligence",
    description:
      "A tilt-rotor tricopter VTOL UAV with STM32F4-based autonomous navigation, offering up to 2 hours of flight time and 100 km range. Designed for surveillance and tactical missions with modular payloads like FPV, thermal imaging, and payload drop systems.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199312/flying_uwnlcf.png",
    video: "",
    technologies: [
      { name: "VTOL", icon: "flight_takeoff" },
      { name: "STM32F4", icon: "developer_board" },
      { name: "ArduPilot", icon: "memory" },
      { name: "MAVLink", icon: "wifi_tethering" },
      { name: "Thermal Imaging", icon: "thermal_camera" },
    ],
    status: "ongoing",
    year: "2025",
    collaborators: [
      {
        name: "Nikhilan J M",
        avatar: "nikhilan.jpg",
        role: "UAV System Architect",
      },
    ],
    link: "https://drive.google.com/open?id=1qn0QBKVX1NimRTcTCJFXhmwSxl_lv_TR",
    progress: 75,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Tilt-rotor tricopter UAV with servo-driven tilt mechanism for transition between vertical takeoff and fixed-wing flight. Built on STM32F4 running customized ArduPilot firmware. Features include up to 2 hours of flight, 100 km range, modular payloads (FPV, thermal imaging, delivery systems), and autonomous GPS waypoint navigation. Communication via MAVLink and long-range ELRS. Controlled via Mission Planner and QGroundControl.",
      },
      {
        title: "Impact",
        content:
          "Enables runway-free VTOL operations with fixed-wing efficiency. Reduces manual oversight with autonomous features. Adaptable for surveillance, defense, disaster relief, and tactical payload delivery. Scalable for AI and swarm applications.",
      },
      {
        title: "Achievements",
        content: "Awarded Best Creative Design Excellence at Innotek 2025.",
      },
    ],
  },
  {
    id: 5,
    priority: 10,
    featured: true,
    title: "Hybrid Counter Drone Detection System",
    tagline:
      "Detect, Track, Defend – AI-Powered Hybrid Counter-Drone detection System",
    description:
      "ROS 2-based hybrid counter-drone system featuring motorized pan-tilt tracking, YOLOv11-powered visual detection, and YAMNet audio classification for real-time multi-modal threat identification.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199315/ros-2_q0wmgd.png",
    video: "",
    technologies: [
      { name: "ROS 2", icon: "hub" },
      { name: "Computer Vision", icon: "visibility" },
      { name: "YOLOv11", icon: "memory" },
      { name: "YAMNet (Audio AI)", icon: "graphic_eq" },
      { name: "Real-time Tracking", icon: "track_changes" },
    ],
    status: "ongoing",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "ROS & Robotics Engineer",
      },
      {
        name: "Manasa",
        avatar: "manasa.jpg",
        role: "Vision & Audio AI Engineer",
      },
      { name: "Manish", avatar: "manish.jpg", role: "Hardware Integration" },
      { name: "Aman", avatar: "aman.jpg", role: "Embedded Systems" },
    ],
    link: "https://res.cloudinary.com/dmkku8emk/image/upload/v1756113412/1_r1scrw.png",
    progress: 60,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Built on ROS 2, the system uses modular, parallel processing to manage multi-modal detection streams. YOLOv11 detects drones visually via an analog camera through AV-to-HDMI conversion. A motorized pan-tilt unit tracks targets using visual feedback. YAMNet CNN enables robust drone audio detection under noise. Visual-audio fusion enhances threat identification and minimizes false positives.",
      },
      {
        title: "Impact",
        content:
          "Enhances aerial threat security by enabling real-time, multi-modal drone detection. Reduces false positives by 60% using audio-visual fusion. Supports scalable multi-drone tracking, improving defense efficiency in sensitive zones.",
      },
    ],
  },
  {
    id: 6,
    priority: 10,
    featured: true,
    title: "AmphiBot",
    tagline: "A Multi terrain robot",
    description:
      "A compact amphibious robot with servo-driven fins, modular 3D-printed body, waterproof sealing, and efficient movement on land and water, with space for sensors and electronics.",
    image:
      "https://res.cloudinary.com/dmkku8emk/image/upload/v1756199314/sub-marine_chedne.png",
    video: "",
    technologies: [
      { name: "Amphibious Robotics", icon: "directions_boat" },
      { name: "3D Printing (PLA+)", icon: "print" },
      { name: "Open-loop Control", icon: "tune" },
      { name: "Arduino", icon: "developer_board" },
      { name: "Bio-inspired Design", icon: "pets" },
    ],
    status: "completed",
    year: "2024",
    collaborators: [
      {
        name: "Bhanu Mahesh",
        avatar: "bhanu_mahesh.jpg",
        role: "Mechanical & Control Designer",
      },
      {
        name: "Manasa Murarisetty",
        avatar: "manasa.jpg",
        role: "Fabrication & Testing Engineer",
      },
    ],
    link: "https://drive.google.com/open?id=1WqXmOErhGYZOXFFm_jVqjEnrielcWcex",
    progress: 100,
    accordion: [
      {
        title: "Technical Details",
        content:
          "Amphibious robot with servo-actuated fins (4), undulating motion, 3D-printed PLA+ modular body, waterproof sealing (O-rings, silicone gel), dual caps, cross beams, and internal bay. Servo layout: 7.5 cm longitudinal, 5.3 cm lateral. Controlled by Arduino (PWM), micro servos (2.5 kg-cm), 5–6V battery. Uses open-loop sine wave control. Design in Fusion 360, printed via FDM (0.2 mm layer, 15–25% infill, ~35 hrs print time). Features waterproof mounts, sensor-ready bay, and compact low-drag layout for both land and water.",
      },
      {
        title: "Impact",
        content:
          "Demonstrates a low-cost, efficient amphibious mobility solution for students, researchers, and disaster response. Enables bio-inspired exploration with modular design and waterproofed compact form. Can be scaled for educational or field use.",
      },
      {
        title: "Achievements",
        content: "Innotek - Multi Stream Project Award",
      },
    ],
  },
];
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  url?: string;
  priority: number;
  featured: boolean;
  year: string;
  collaborators: {
    name: string;
    avatar: string;
    role: string;
  }[];
  technologies?: {
    name: string;
    icon: string;
  }[];
  status?: string;
  link?: string;
  progress?: number;
  accordion?: {
    title: string;
    content: string;
  }[];
}
