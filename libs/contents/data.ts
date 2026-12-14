import {
  GraduationCap,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";

export const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Admission", href: "/admission" },
    { name: "Parents", href: "/parents" },
    { name: "Gallery", href: "/gallary" },
    { name: "Blog", href: "/#blog" },
  ];
  
  
  import type { LucideIcon } from "lucide-react";
  import {
    Award,
    Users,
    Building2,
    Handshake,
  } from "lucide-react";
  
  type TrustFeature = {
    number: string;
    title: string;
    description: string;
    Icon: LucideIcon;
  };
  
  export const trustFeatures: TrustFeature[] = [
    {
      number: "01",
      title: "Academic Excellence",
      description: "Quality education that inspires learning and achievement.",
      Icon: Award,
    },
    {
      number: "02",
      title: "Dedicated Educators",
      description: "Experienced teachers committed to every student's growth.",
      Icon: Users,
    },
    {
      number: "03",
      title: "Modern Facilities",
      description: "Safe, welcoming spaces designed for effective learning.",
      Icon: Building2,
    },
    {
      number: "04",
      title: "Parent Partnership",
      description: "Keeping families informed and involved in student progress.",
      Icon: Handshake,
    },
  ];
  


export const approaches = [
  {
    number: "01",
    title: "Student-Centred Learning",
    description:
      "We recognise every student's potential and create opportunities for individual growth and achievement.",
    color: "orange",
    Icon: GraduationCap,
  },
  {
    number: "02",
    title: "Character & Values",
    description:
      "We nurture discipline, integrity, respect and responsibility to develop well-rounded individuals.",
    color: "green",
    Icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Learning Beyond Classrooms",
    description:
      "We combine academic learning with practical experiences that inspire creativity, critical thinking and confidence.",
    color: "blue",
    Icon: Lightbulb,
  },
];



export const programs = [
    {
      number: "01",
      age: "Nursery School",
      title: "Play-Based Learning",
      description:
        "A nurturing foundation where young learners begin their educational journey through guided discovery and early development.",
      activities: "Sensory play · Music · Discovery",
      href: "#contact",
    },
    {
      number: "02",
      age: "Ages 10–22",
      title: "Primary & Secondary",
      description:
        "Preparing students for higher education and future opportunities through academic excellence and personal development.",
      activities: "JS1, JS2, JS3 · SS1, SS2, SS3",
      href: "#contact",
    },
  ];
  
  export const dailyActivities = [
    {
      time: "7:00 AM – 8:30 AM",
      title: "Morning Assembly & Devotion",
      description:
        "Students gather for prayers, worship, announcements, national anthem, and the day's opening activities.",
      icon: "sunrise",
    },
    {
      time: "8:30 AM – 12:00 PM",
      title: "Classroom Learning",
      description:
        "Engaging lessons, class discussions, practical activities, and guided academic instruction.",
      icon: "utensils",
    },
    {
      time: "12:00 PM – 12:30 PM",
      title: "Break & Recreation",
      description:
        "Students enjoy refreshments, social interaction, and time to relax.",
      icon: "trees",
    },
    {
      time: "12:30 PM – 2:00 PM",
      title: "Afternoon Lessons & Closing",
      description:
        "Continuation of academic activities, assignments, daily reflections, and preparation for dismissal.",
      icon: "trees",
    }
  ];
  
  export const impactStats = [
    {
      value: "10+",
      label: "Years of Excellence",
      description: "A lasting commitment to quality education.",
    },
    {
      value: "250+",
      label: "Students Enrolled",
      description: "Learners growing through quality education.",
    },
    {
      value: "15+",
      label: "Qualified Educators",
      description: "Dedicated professionals shaping future generations.",
    },
    {
      value: "98%",
      label: "Parent Satisfaction",
      description: "A community built on trust and care.",
    },
  ];
  
  export const joylooBenefits = [
    {
      title: "Safe, Nurturing Environment",
      description:
        "We create welcoming, child-friendly spaces where children feel secure, comfortable and confident to explore.",
    },
    {
      title: "Play-Based Learning with Purpose",
      description:
        "Our activities combine fun and meaningful learning to develop curiosity, creativity and essential life skills.",
    },
    {
      title: "Experienced & Caring Educators",
      description:
        "Our dedicated educators provide individual attention, encouragement and support throughout every child's journey.",
    },
    {
      title: "Clear Communication with Parents",
      description:
        "We keep families informed through regular updates, open communication and meaningful progress sharing.",
    },
  ];
  



  export const testimonials = [
    {
      name: "Grace Okafor",
      role: "Parent",
      initials: "GO",
      rating: 5,
      quote:
        "The dedication of the teachers and the quality of education have exceeded our expectations. We have seen remarkable academic and personal growth in our child.",
    },
    {
      name: "Chinedu Eze",
      role: "WAEC 2025 · 3 A's, 4 B's, 2 C's",
      initials: "CE",
      rating: 5,
      quote:
        "My teachers were always ready to guide and encourage me. Their support and commitment helped me achieve excellent WAEC results.",
    },
    {
      name: "Esther Williams",
      role: "Parent",
      initials: "EW",
      rating: 5,
      quote:
        "Choosing this school was one of our best decisions. The learning environment is excellent, and the teachers genuinely care about their students.",
    },
    {
      name: "Daniel Okoro",
      role: "JAMB 2025 · 287 Score",
      initials: "DO",
      rating: 5,
      quote:
        "The academic preparation and extra lessons gave me the confidence I needed for JAMB. I am grateful to my teachers for helping me achieve my admission goals.",
    },
    {
      name: "Mercy Adeyemi",
      role: "NECO 2025 · 5 A's, 3 B's, 1 C",
      initials: "MA",
      rating: 5,
      quote:
        "The lessons were engaging, and my teachers made sure I understood every topic. Their encouragement helped me perform well in my examinations.",
    },
    {
      name: "David Johnson",
      role: "Parent",
      initials: "DJ",
      rating: 5,
      quote:
        "What stands out most is the balance between academic excellence, discipline, and character development. We are happy with the positive impact the school has made.",
    },
  ];
  
  
  export const faqs = [
    {
      question: "What age groups do you accept?",
      answer:
        "Ave Maria welcomes children between the ages of 3 and 22, with learning experiences designed around their individual developmental stages.",
    },
    {
      question: "What is your daily schedule like?",
      answer:
        "Our day balances guided learning, creative activities, social interaction, outdoor play and appropriate rest periods.",
    },
    {
      question: "How do you ensure children's safety?",
      answer:
        "We prioritize a safe, nurturing environment with attentive supervision, child-friendly spaces and consistent care routines. Contact us for details about our specific safety procedures.",
    },
    {
      question: "How do you communicate with parents during the day?",
      answer:
        "We believe in keeping parents connected through regular updates and communication about their child's activities and progress.",
    },
    {
      question: "Can we schedule a visit before enrolling?",
      answer:
        "Absolutely. We encourage families to arrange a visit, meet our educators and experience the Ave Maria Academy environment before making an enrollment decision.",
    },
  ];
  
  export const blogPosts = [
    {
      category: "Early Childhood",
      title: "Supporting Your Child Through Their First Learning Experiences",
      description:
        "Simple ways parents can help children develop confidence and curiosity from an early age.",
      date: "Parenting Guide",
      readTime: "5 min read",
      color: "green",
      image:
        "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=700&q=85",
    },
    {
      category: "Parenting Tips",
      title: "Building Healthy Habits Through Everyday Play",
      description:
        "Discover how everyday activities can encourage creativity, communication and independence.",
      date: "Learning & Growth",
      readTime: "4 min read",
      color: "blue",
      image:
        "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=700&q=85",
    },
    {
      category: "Child Development",
      title: "Creating Spaces Where Little Minds Can Explore",
      description:
        "Why the right environment makes a difference in children's early development.",
      date: "Child Development",
      readTime: "6 min read",
      color: "orange",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&q=85",
    },
  ];
  

  export const galleryCategories = ["All", "Classrooms", "Outdoor Play", "Arts & Crafts", "Events"] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  ratio: string; // Tailwind aspect class, for the masonry layout
}

const unsplashA = "/images/hero4.jpeg";
const unsplashB = "/images/hero2.jpg";

export const galleryItems: GalleryItem[] = [
  { id: "g1", src: "/images/hero6.jpg", alt: "Children learning together in a bright classroom", title: "Morning circle time", category: "Classrooms", ratio: "aspect-[4/3]" },
  { id: "g2", src: "/images/images1.jpeg", alt: "Smiling child at play", title: "Big smiles, big ideas", category: "Outdoor Play", ratio: "aspect-[4/5]" },
  { id: "g3", src: unsplashA, alt: "Educator reading with children", title: "Story corner", category: "Classrooms", ratio: "aspect-square" },
  { id: "g4", src: "/images/hero4.jpeg", alt: "Child focused on a learning activity", title: "Hands-on discovery", category: "Arts & Crafts", ratio: "aspect-[3/4]" },
  { id: "g5", src: unsplashB, alt: "Children enjoying the learning environment", title: "Exploring together", category: "Events", ratio: "aspect-[4/3]" },
  { id: "g6", src: "/images/images4.jpeg", alt: "Group activity in class", title: "Teamwork time", category: "Classrooms", ratio: "aspect-[4/5]" },
  { id: "g7", src: "/images/images3.jpeg", alt: "Child painting", title: "Little artists", category: "Arts & Crafts", ratio: "aspect-square" },
  { id: "g8", src: "/images/images1.jpeg", alt: "Child playing outdoors", title: "Fresh-air play", category: "Outdoor Play", ratio: "aspect-[4/3]" },
  { id: "g9", src: unsplashA, alt: "Children at a school event", title: "Celebration day", category: "Events", ratio: "aspect-[3/4]" },
];

/* ───────── Admission ───────── */
export interface AdmissionStep {
  title: string;
  description: string;
}

export const admissionSteps: AdmissionStep[] = [
  { title: "Apply online", description: "Fill in the short application form below. It takes about five minutes." },
  { title: "Visit our school", description: "Tour our classrooms and play spaces, and meet the team who'll care for your child." },
  { title: "Meet & play", description: "A relaxed, play-based meeting so we can get to know your child and their needs." },
  { title: "Welcome to Ave Maria Academy", description: "Confirm your place, complete enrolment and get ready for a joyful first day." },
];

export const admissionRequirements: string[] = [
  "Child's birth certificate",
  "Up-to-date immunisation record",
  "Two recent passport photographs",
  "Parent or guardian ID",
  "Completed medical & allergy form",
  "Two emergency contact details",
];

export interface AgeGroup {
  name: string;
  ages: string;
  schedule: string;
  description: string;
}

export const ageGroups: AgeGroup[] = [
  { name: "Toddlers", ages: "1–2 years", schedule: "Mon–Fri · 8:00am – 12:00pm", description: "Gentle routines, sensory play and first words in a calm, caring space." },
  { name: "Primary", ages: "5–11 years", schedule: "Mon–Fri · 8:00am – 2:00pm", description: "School-readiness skills, early reading and confident independence." },
  { name: "Junior & Secondary", ages: "11–23 years", schedule: "Mon–Fri · 8:00am – 2:30pm", description: "School-readiness skills, early reading and confident independence." },
];


/* ───────── About ───────── */
export interface AboutStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const aboutStats: AboutStat[] = [
  { value: 12, suffix: "+", label: "Years of nurturing" },
  { value: 350, suffix: "+", label: "Happy families" },
  { value: 24, label: "Qualified educators" },
  { value: 8, prefix: "1:", label: "Teacher-to-child ratio" },
];

export type ValueIcon = "safety" | "curiosity" | "kindness" | "creativity" | "inclusion" | "partnership";

export interface CoreValue {
  title: string;
  description: string;
  icon: ValueIcon;
}

export const coreValues: CoreValue[] = [
  { title: "Safety first", description: "Secure spaces, trained staff and calm routines so every child feels protected.", icon: "safety" },
  { title: "Curiosity", description: "We follow children's questions and turn everyday moments into discovery.", icon: "curiosity" },
  { title: "Kindness", description: "We model empathy, patience and respect in every interaction.", icon: "kindness" },
  { title: "Creativity", description: "Art, music and imaginative play are part of every single day.", icon: "creativity" },
  { title: "Inclusion", description: "Every child is welcomed, celebrated and supported to grow at their own pace.", icon: "inclusion" },
  { title: "Partnership", description: "We work hand in hand with families, sharing progress openly and often.", icon: "partnership" },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const team: TeamMember[] = [
  { name: "Amara Okafor", role: "Founder & Head of School", bio: "Early-years specialist with a passion for play-based learning and warm, safe classrooms.", image: "/images/images1.jpeg" },
  { name: "Daniel Mensah", role: "Lead Preschool Educator", bio: "Turns every lesson into an adventure, from storytelling to garden science.", image: "/images/images3.jpeg" },
  { name: "Grace Bello", role: "Toddler Room Lead", bio: "Creates gentle routines that help our youngest learners feel calm and confident.", image: "/images/images4.jpeg" },
  { name: "Tunde Adeyemi", role: "Creative Arts Teacher", bio: "Brings music, movement and messy art into every child's week.", image: "/images/images1.jpeg" },
];