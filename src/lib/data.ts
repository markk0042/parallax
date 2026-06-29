export const clinic = {
  name: "RestWell Sleep Medicine",
  tagline: "Expert sleep assessments & diagnostics",
  phone: "(555) 482-REST",
  phoneHref: "tel:+15554827378",
  email: "care@restwellsleep.com",
  address: {
    street: "1240 Meridian Health Parkway, Suite 300",
    city: "Portland",
    state: "OR",
    zip: "97201",
    full: "1240 Meridian Health Parkway, Suite 300, Portland, OR 97201",
  },
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
    { day: "Saturday", time: "8:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book Appointment" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: "15+", label: "Years of expertise" },
  { value: "12,000+", label: "Patients diagnosed" },
  { value: "98%", label: "Patient satisfaction" },
  { value: "4.9", label: "Average rating" },
];

export const services = [
  {
    id: "sleep-assessment",
    title: "Comprehensive Sleep Assessment",
    shortDescription:
      "A thorough clinical evaluation to identify the root cause of your sleep difficulties.",
    description:
      "Our board-certified sleep specialists conduct an in-depth review of your sleep history, lifestyle factors, and symptoms. Using validated screening tools and clinical interviews, we build a complete picture of your sleep health before recommending next steps.",
    icon: "clipboard",
    features: [
      "Detailed sleep history review",
      "Epworth & STOP-BANG screening",
      "Lifestyle & medication assessment",
      "Personalized diagnostic plan",
    ],
  },
  {
    id: "polysomnography",
    title: "In-Lab Polysomnography",
    shortDescription:
      "Gold-standard overnight sleep study in our accredited sleep laboratory.",
    description:
      "Polysomnography monitors brain waves, breathing, heart rate, oxygen levels, and body movements throughout the night. Our state-of-the-art lab provides a comfortable, hotel-like environment with continuous technician monitoring.",
    icon: "moon",
    features: [
      "AASM-accredited sleep lab",
      "Continuous technician monitoring",
      "Full respiratory & neurological data",
      "Results within 5 business days",
    ],
  },
  {
    id: "home-sleep-test",
    title: "Home Sleep Apnea Testing",
    shortDescription:
      "Convenient at-home diagnostic testing for suspected obstructive sleep apnea.",
    description:
      "For qualifying patients, we offer FDA-cleared home sleep testing devices that you wear in your own bed. A sleep technologist walks you through setup, and our physicians interpret results with the same rigor as in-lab studies.",
    icon: "home",
    features: [
      "Easy self-application device",
      "Video setup assistance",
      "Physician-reviewed results",
      "Ideal for OSA screening",
    ],
  },
  {
    id: "mslt-mwt",
    title: "MSLT & MWT Testing",
    shortDescription:
      "Daytime sleepiness studies for narcolepsy and hypersomnia evaluation.",
    description:
      "The Multiple Sleep Latency Test (MSLT) and Maintenance of Wakefulness Test (MWT) measure how quickly you fall asleep and your ability to stay awake. These are essential diagnostics for narcolepsy, idiopathic hypersomnia, and occupational fitness assessments.",
    icon: "sun",
    features: [
      "Narcolepsy & hypersomnia workup",
      "Post-PSG daytime protocol",
      "Occupational clearance support",
      "Expert neurologist interpretation",
    ],
  },
  {
    id: "cpap-titration",
    title: "CPAP Titration Study",
    shortDescription:
      "Overnight study to determine your optimal positive airway pressure settings.",
    description:
      "After a sleep apnea diagnosis, a CPAP titration study fine-tunes your therapy settings in real time. Our technicians adjust pressure levels throughout the night to eliminate apneas while maximizing comfort.",
    icon: "wind",
    features: [
      "Real-time pressure adjustment",
      "Mask fitting consultation",
      "Comfort optimization",
      "Therapy prescription included",
    ],
  },
  {
    id: "insomnia-program",
    title: "Insomnia Diagnostic Program",
    shortDescription:
      "Structured evaluation and CBT-I pathway for chronic insomnia sufferers.",
    description:
      "Chronic insomnia requires more than a sleep study. Our program combines actigraphy, sleep diaries, and cognitive behavioral therapy for insomnia (CBT-I) principles to address the behavioral and psychological drivers of sleeplessness.",
    icon: "brain",
    features: [
      "2-week actigraphy monitoring",
      "Sleep diary analysis",
      "CBT-I assessment & referral",
      "Non-medication treatment focus",
    ],
  },
];

export const conditions = [
  "Obstructive Sleep Apnea",
  "Insomnia",
  "Narcolepsy",
  "Restless Legs Syndrome",
  "Circadian Rhythm Disorders",
  "Parasomnias",
  "Hypersomnia",
  "REM Sleep Behavior Disorder",
];

export const team = [
  {
    name: "Dr. Elena Vasquez, MD",
    role: "Medical Director & Board-Certified Sleep Specialist",
    credentials: "ABIM Sleep Medicine, ABPN Neurology",
    bio: "Dr. Vasquez has led RestWell's clinical program since 2012. She completed her fellowship at Stanford Sleep Medicine and has published extensively on sleep apnea diagnostics.",
    image: "/team/vasquez.jpg",
  },
  {
    name: "Dr. James Okonkwo, MD",
    role: "Sleep Medicine Physician",
    credentials: "ABIM Sleep Medicine, ABIM Internal Medicine",
    bio: "Dr. Okonkwo specializes in complex sleep-disordered breathing and CPAP therapy optimization. He sees patients across our in-lab and home testing programs.",
    image: "/team/okonkwo.jpg",
  },
  {
    name: "Dr. Sarah Lindström, PhD",
    role: "Clinical Psychologist — Behavioral Sleep Medicine",
    credentials: "Diplomate, BBSM",
    bio: "Dr. Lindström leads our insomnia and circadian rhythm programs, integrating CBT-I and chronotherapy into comprehensive treatment plans.",
    image: "/team/lindstrom.jpg",
  },
  {
    name: "Maria Chen, RPSGT",
    role: "Lead Polysomnographic Technologist",
    credentials: "RPSGT, CCSH",
    bio: "Maria oversees our accredited sleep laboratory and ensures every study meets the highest AASM standards for data quality and patient comfort.",
    image: "/team/chen.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "After years of exhaustion, Dr. Vasquez's team finally identified my sleep apnea. The home test was so easy, and I had my CPAP within two weeks.",
    author: "Michael R.",
    detail: "Sleep Apnea Patient",
    rating: 5,
  },
  {
    quote:
      "The sleep lab felt nothing like a hospital. The staff made me comfortable, explained everything, and my results were thorough and clear.",
    author: "Patricia L.",
    detail: "Polysomnography Patient",
    rating: 5,
  },
  {
    quote:
      "Dr. Lindström's insomnia program changed my life. I went from 3 hours of sleep to a full night — without relying on medication.",
    author: "David K.",
    detail: "Insomnia Program Graduate",
    rating: 5,
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Schedule Your Consultation",
    description:
      "Book online or call our care team. We'll gather initial information and verify your insurance.",
  },
  {
    step: 2,
    title: "Clinical Evaluation",
    description:
      "Meet with a sleep specialist for a comprehensive assessment and personalized testing plan.",
  },
  {
    step: 3,
    title: "Diagnostic Testing",
    description:
      "Complete your sleep study in our lab or at home, with full technician and physician support.",
  },
  {
    step: 4,
    title: "Results & Treatment Plan",
    description:
      "Review findings with your physician and begin evidence-based treatment tailored to your diagnosis.",
  },
];

export const insuranceProviders = [
  "Blue Cross Blue Shield",
  "Aetna",
  "UnitedHealthcare",
  "Cigna",
  "Medicare",
  "Kaiser Permanente",
  "Providence Health",
  "Moda Health",
];

export const appointmentTypes = [
  { value: "initial-consultation", label: "Initial Consultation" },
  { value: "follow-up", label: "Follow-Up Visit" },
  { value: "sleep-study", label: "Sleep Study (In-Lab)" },
  { value: "home-test", label: "Home Sleep Test Pickup" },
  { value: "results-review", label: "Results Review" },
];
