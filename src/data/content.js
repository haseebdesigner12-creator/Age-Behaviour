import { IMG } from "../lib/images";
import { EMAIL, PHONE, SITE } from "./site";

export const aboutStats = [
  {
    k: "2017",
    v: "Founded",
  },
  {
    k: "50+",
    v: "Professionals",
  },
  {
    k: "3",
    v: "Centers in New Jersey",
  },
];

export const services = [
  {
    n: "01",
    title: "ABA Therapy",
    img: IMG.gymClimb,
    href: `${SITE}/autism-aba/`,
    desc: "Our core ABA programs use evidence-based behavioral techniques to increase communication, reduce challenging behaviors, and promote social and emotional growth.",
  },
  {
    n: "02",
    title: "NJDOE Services",
    img: IMG.classroomTables,
    href: `${SITE}/njdoe/`,
    desc: "We are NJDOE-approved to deliver BCBA-led ABA and related services that support behavior stabilization, Individualized Program (IP) implementation, and school transitions.",
  },
  {
    n: "03",
    title: "Social Skills",
    img: IMG.playRoom,
    href: `${SITE}/social-skills/`,
    desc: "Children and teens learn the “unwritten rules” of social interaction. Our sessions build friendships, perspective-taking, and emotional regulation in a safe, supportive environment.",
  },
  {
    n: "04",
    title: "Summer ABA Program",
    img: IMG.gymSlide,
    href: `${SITE}/summer-aba-program/`,
    desc: "A structured, supportive, and engaging summer environment where children build independence, social skills, and confidence while having fun.",
  },
  {
    n: "05",
    title: "In-Home ABA Therapy",
    img: IMG.treeRoom,
    href: `${SITE}/in-home-aba-therapy/`,
    desc: "In-home ABA therapy helps children and young adults with autism (ages 18 months to 21 years old) build meaningful skills right where they live them — at home. Real routines, real moments, real progress.",
  },
  {
    n: "06",
    title: "ABA Preschool",
    img: IMG.classroomRug,
    href: `${SITE}/aba-preschool-program/`,
    desc: "A preschool-inspired therapy program for children ages 18 months – 6 years old with autism, with 1:1 support from a behavior therapist.",
  },
];

export const steps = [
  {
    n: "01",
    when: "Day one",
    title: "Initial Consultation",
    href: `${SITE}/your-first-day/`,
    short:
      "The first step in our journey together is to understand your family’s unique needs and goals. During the initial consultation, we take the time to learn about your child—their personality, interests, strengths, and areas where additional support may be helpful.",
    rest: "This meeting allows us to answer all your questions about ABA therapy, explain what a typical session looks like, and set realistic expectations for progress. Together, we determine whether ABA therapy is the right fit for your child and family. Once both parties agree that this is a good match, we begin the process of verifying insurance benefits and preparing for the next stage of your child’s ABA journey.",
  },
  {
    n: "02",
    when: "Once benefits are confirmed",
    title: "BCBA Assessment",
    href: `${SITE}/autism-aba/`,
    short:
      "After insurance benefits are confirmed and you provide consent for services, one of our experienced Board Certified Behavior Analysts (BCBAs) conducts a thorough assessment. This step is critical for understanding your child’s current skills, behaviors, and developmental needs.",
    rest: "The BCBA observes your child in natural settings, listens to parents’ insights, and collects data to design a personalized treatment plan tailored to your child’s unique profile. This plan outlines therapy goals, strategies, and milestones, and is submitted to your insurance representative for approval when required. This ensures the plan is both individualized and aligned with coverage requirements, setting a clear roadmap for therapy success.",
  },
  {
    n: "03",
    when: "Once the plan is approved",
    title: "The Therapy Begins",
    href: `${SITE}/in-home-aba-therapy/`,
    short:
      "Once the treatment plan is approved, therapy officially begins. A trained Behavioral Technician, supervised by your BCBA, works directly with your child and family to implement the plan.",
    rest: "Each session is structured, consistent, and guided by positive reinforcement, helping your child develop essential skills in communication, social interaction, emotional regulation, and daily living. Therapy is provided in-home or at our clinics depending on your family’s needs. Our approach emphasizes both progress and engagement, creating a supportive environment where children feel safe, confident, and motivated to learn.",
  },
  {
    n: "04",
    when: "Every day, everywhere",
    title: "Coordination of Care",
    href: `${SITE}/meet-the-team/`,
    short:
      "At New Age Behavior, we believe that ABA therapy is most effective when the entire support network is involved. We collaborate closely with parents, family members, teachers, caregivers, and even babysitters to ensure consistency and reinforcement of skills across all environments.",
    rest: "By maintaining open communication and coordinated efforts, we maximize your child’s learning opportunities and ensure that gains made in therapy translate into real-life skills, both at home and in school settings.",
  },
  {
    n: "05",
    when: "Every 6 months",
    title: "Reassessment and Progress Reviewing",
    href: `${SITE}/autism-aba/`,
    short:
      "ABA therapy is an ongoing, evolving process, and we stay with your family every step of the way. Every six months, our team conducts a thorough progress review and reassessment, evaluating the effectiveness of current strategies and updating your child’s treatment plan to reflect growth and new objectives.",
    rest: "This process celebrates milestones, identifies emerging needs, and ensures that your child continues to progress toward independence and social success. Our goal is to provide consistent, measurable improvements that empower both children and their families.",
  },
  {
    n: "06",
    when: "Ongoing",
    title: "Ongoing Monitoring and Support",
    href: `${SITE}/your-first-day/`,
    short:
      "Your peace of mind is a top priority. Our senior clinicians supervise all therapy sessions using a rigorous, data-driven approach to track ongoing progress.",
    rest: "Families receive continuous training, coaching, and support, allowing parents to confidently apply ABA strategies at home and in daily routines. We adjust therapy methods as needed, ensuring children continue to thrive while families feel equipped and supported throughout the journey. This ongoing supervision ensures that your child receives the highest quality of care and that therapy results are meaningful, sustainable, and integrated into everyday life.",
  },
];

export const bioFor = (K, q) =>
  `${K} is part of the New Age Behavior team as ${q}, helping children and families across New Jersey build confidence, independence and meaningful connections through compassionate, evidence-based ABA support.`;

export const team = [
  {
    n: "01",
    name: "Meghan Schneck",
    role: "Senior BCBA",
    img: IMG.meghan,
    bio: "Meghan is part of the New Age Behavior team, helping children and families across New Jersey build confidence, independence and meaningful connections through compassionate, evidence-based ABA support.",
  },
  {
    n: "02",
    name: "Cindy Villazon",
    role: "Registered Behavior Technician (RBT)",
    img: IMG.cindy,
    bio: bioFor("Cindy", "a Registered Behavior Technician (RBT)"),
  },
  {
    n: "03",
    name: "Jesse Hill",
    role: "Clinical Director & BCBA",
    img: IMG.jesse,
    bio: bioFor("Jesse", "Clinical Director & BCBA"),
  },
  {
    n: "04",
    name: "Laura Orlando",
    role: "Founder & BCBA",
    img: IMG.laura,
    bio: bioFor("Laura", "Founder & BCBA"),
  },
  {
    n: "05",
    name: "T.J. Gavor",
    role: "NJDOE Coordinator",
    img: IMG.tj,
    bio: bioFor("T.J.", "NJDOE Coordinator"),
  },
  {
    n: "06",
    name: "Jessica S.",
    role: "BCBA, School Psychologist",
    img: IMG.jess,
    bio: bioFor("Jessica", "a BCBA and School Psychologist"),
  },
  {
    n: "07",
    name: "Courtney Singletary",
    role: "BCBA & School Counselor",
    img: IMG.courtney,
    bio: bioFor("Courtney", "a BCBA and School Counselor"),
  },
  {
    n: "08",
    name: "Mark Orlando",
    role: "Head of Operations & BCBA",
    img: IMG.mark,
    bio: bioFor("Mark", "Head of Operations & BCBA"),
  },
];

export const peekPhotos = [
  {
    src: IMG.gymSlide,
    label: "Sensory gym",
    span: "md:col-span-7",
    h: "h-[300px] md:h-[460px]",
  },
  {
    src: IMG.treeRoom,
    label: "Tree-wall room",
    span: "md:col-span-5",
    h: "h-[300px] md:h-[460px]",
  },
  {
    src: IMG.classroomRug,
    label: "“be Adventurous” classroom",
    span: "md:col-span-4",
    h: "h-[280px] md:h-[360px]",
  },
  {
    src: IMG.playRoom,
    label: "Play · Create · Grow room",
    span: "md:col-span-4",
    h: "h-[280px] md:h-[360px]",
  },
  {
    src: IMG.classroomTables,
    label: "Learning room",
    span: "md:col-span-4",
    h: "h-[280px] md:h-[360px]",
  },
];

export const faqs = [
  {
    q: "What happens at the initial consultation?",
    a: "We take the time to learn about your child—their personality, interests, strengths, and areas where additional support may be helpful. We answer all your questions about ABA therapy, explain what a typical session looks like, and set realistic expectations for progress.",
  },
  {
    q: "Where does therapy take place?",
    a: "Therapy is provided in-home or at our clinics, depending on your family’s needs. We have three centers in New Jersey: Bergen (Westwood), Ocean (Bayville) and Monmouth (Eatontown).",
  },
  {
    q: "What ages do your programs support?",
    a: "In-home ABA therapy supports children and young adults with autism from 18 months to 21 years old. Our ABA Preschool is a preschool-inspired therapy program for children ages 18 months to 6 years old with autism.",
  },
  {
    q: "How do insurance benefits fit in?",
    a: "Once you and our team agree that ABA is a good match, we begin the process of verifying insurance benefits. After benefits are confirmed, your BCBA designs a personalized treatment plan, which is submitted to your insurance representative for approval when required.",
  },
  {
    q: "How often is my child’s progress reviewed?",
    a: "Every six months our team conducts a thorough progress review and reassessment, updating your child’s treatment plan to reflect growth and new objectives. Our senior clinicians also supervise all therapy sessions using a data-driven approach.",
  },
  {
    q: "What is my role as a parent?",
    a: "An active one. Families receive continuous training, coaching, and support so parents can confidently apply ABA strategies at home and in daily routines, and we collaborate with teachers, caregivers and family members to keep skills consistent everywhere.",
  },
  {
    q: "How do I get started?",
    a: `Fill out the inquiry form below, email ${EMAIL}, or call ${PHONE}. The conversation starts with you — we listen and help you think things through.`,
  },
];

export const interests = [
  "Not sure yet",
  "ABA Therapy",
  "NJDOE Services",
  "Social Skills",
  "Summer ABA Program",
  "In-Home ABA Therapy",
  "ABA Preschool",
];

export const heroAvatars = [
  {
    src: IMG.laura,
    alt: "Laura Orlando",
  },
  {
    src: IMG.tj,
    alt: "T.J. Gavor",
  },
  {
    src: IMG.jess,
    alt: "Jessica S.",
  },
  {
    src: IMG.courtney,
    alt: "Courtney Singletary",
  },
];

export const heroPhotos = [
  {
    src: IMG.gymSlide,
    label: "Clinic programs",
    alt: "Sensory gym with a blue-and-yellow slide",
  },
  {
    src: IMG.treeRoom,
    label: "In-home therapy",
    alt: "Calm therapy room with a tree-shaped bookshelf",
  },
  {
    src: IMG.classroomRug,
    label: "Parent guidance",
    alt: "Classroom with a small table and rug",
  },
];
