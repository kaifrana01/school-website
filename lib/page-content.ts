export type PageSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type PageContent = {
  section: string;
  title: string;
  subtitle: string;
  intro: string;
  image: string;
  supportingImages?: Array<{ src: string; alt: string; caption: string }>;
  highlights: Array<{ title: string; body: string; label?: string }>;
  sections: PageSection[];
  cta?: { label: string; href: string; note: string };
};

const image = (photo: string) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1400&q=85`;

export const pageContent: Record<string, PageContent> = {
  "about/profile": {
    section: "About the school",
    title: "Learning that begins with joy",
    subtitle: "Amayra Public School welcomes children from Nursery through Class 8, with learning shaped around joy, safety and academic curiosity.",
    image: "/school-photos/school-community.jpeg",
    intro: "Amayra Public School supports children from their first playful explorations through the growing independence of middle school. The pathway is designed for ages 2 to 14 and is organised across three learning wings.",
    highlights: [
      { title: "Nursery–Class 8", body: "A learning pathway from early years through middle school", label: "Our classes" },
      { title: "Ages 2–14", body: "Learning shaped for children at different stages", label: "Our learners" },
      { title: "Three learning wings", body: "Early Years, Primary and Middle", label: "Our structure" },
      { title: "Running since 2021", body: "Amayra Public School has been running since 2021, growing alongside its school community.", label: "Our journey" },
    ],
    sections: [
      { title: "Joy, safety and curiosity", body: "The school aims to keep children safe, known and curious, giving their learning purpose from the first Nursery day through Class 8.", bullets: ["Play, movement and creativity in Early Years", "Patient development of literacy and numeracy", "Questions, experimentation and reasoning in the Middle wing"] },
      { title: "A school community that grows together", body: "Children move through a connected pathway, with learning that grows from exploration to foundational skills and increasingly independent thinking." },
    ],
    cta: { label: "Explore the learning pathway", href: "/academics/curriculum", note: "See how Early Years, Primary and Middle support different stages of learning." },
  },
  "about/campus": {
    section: "About the school",
    title: "Come and discover Amayra",
    subtitle: "A campus visit gives your family time to see the school and talk with our team.",
    image: "/school-photos/school-opening-ceremony.jpeg",
    intro: "Families can book a campus tour during the school term. It is an opportunity to ask questions, understand the learning approach and consider the right next step for your child.",
    highlights: [
      { title: "Book a tour", body: "Arrange a campus walkthrough at a time that suits your family", label: "Visit" },
      { title: "Meet our team", body: "Talk about your child's age, class and learning needs", label: "Connect" },
      { title: "Plan next steps", body: "Get guidance about the enquiry and registration process", label: "Admissions" },
    ],
    sections: [
      { title: "A visit for your family", body: "Contact the admissions office to arrange a campus tour during the school term. The team can help with visit arrangements and questions about enrollment or transfers." },
      { title: "Ask us directly", body: "For current information about campus facilities, student-day schedules, uniform or transport, please contact the school rather than relying on unconfirmed details." },
    ],
    cta: { label: "Book a campus tour", href: "/contact", note: "Call or email the school to arrange a walkthrough." },
  },
  "about/vision-mission": {
    section: "About the school",
    title: "Joy, safety and academic curiosity",
    subtitle: "A learning approach that helps children explore, build foundations and think deeply.",
    image: image("photo-1503676260728-1c00da094a0b"),
    intro: "Amayra's approach is centred on children learning with joy, feeling safe and growing their academic curiosity. Each wing supports a different part of that journey.",
    highlights: [
      { title: "Joy", body: "Make room for play, movement and creativity", label: "Early Years" },
      { title: "Strong foundations", body: "Build literacy and numeracy with patience", label: "Primary" },
      { title: "Curiosity", body: "Ask questions, test ideas and explain reasoning", label: "Middle" },
    ],
    sections: [
      { title: "A welcoming start", body: "Early Years learning uses play, movement and creativity to help children build confidence and try new things." },
      { title: "Learning with purpose", body: "As children grow, foundational skills support further learning, while older students are encouraged to think critically across STEM, languages and more." },
    ],
  },
  "about/leadership": {
    section: "Our owner",
    title: "A welcome from our owner",
    subtitle: "A school built on care, curiosity and purposeful learning.",
    image: "/school-photos/school-owner-portrait.jpeg",
    supportingImages: [
      {
        src: "/school-photos/school-owner-at-gathering.jpeg",
        alt: "Amayra Public School owner in a candid portrait",
        caption: "Another moment with the owner",
      },
    ],
    intro: "Amayra Public School's owner welcomes families to learn more about a school community shaped by joy, safety and academic curiosity.",
    highlights: [
      { title: "Every child is known", body: "Learning begins with attention to each child's questions and pace", label: "Care" },
      { title: "Curiosity is encouraged", body: "Children are invited to explore, ask and explain", label: "Learning" },
      { title: "Families are welcome", body: "Talk with the school team about your child's next steps", label: "Community" },
    ],
    sections: [
      { title: "A welcome to families", body: "We look forward to meeting your family and learning more about your child's interests, questions and needs." },
      { title: "Growing through every wing", body: "From playful early exploration to foundational learning and critical thinking, the school aims to make each step feel purposeful and supportive." },
    ],
    cta: { label: "Meet the school team", href: "/contact", note: "Arrange a campus visit and speak with our admissions team." },
  },
  "about/house-system": {
    section: "About the school",
    title: "Three wings, one learning journey",
    subtitle: "Early Years, Primary and Middle provide a connected pathway from Nursery through Class 8.",
    image: image("photo-1461896836934-ffe607ba8211"),
    intro: "Amayra Public School organises its Nursery to Class 8 pathway into three learning wings. Each one reflects how children learn and grow at different stages.",
    highlights: [
      { title: "Early Years", body: "Play, movement and creativity build confidence", label: "Explore" },
      { title: "Primary", body: "Literacy and numeracy form a strong foundation", label: "Build" },
      { title: "Middle", body: "Critical thinking grows through questions and testing ideas", label: "Think" },
    ],
    sections: [
      { title: "A connected pathway", body: "Children progress from early exploration to foundational learning and then to a middle wing that encourages them to question, test and explain ideas." },
      { title: "Find the right next step", body: "Contact admissions to discuss your child's age, the class you are considering and current enrollment information." },
    ],
    cta: { label: "Ask about admissions", href: "/admissions/process", note: "Our team can help your family understand the next steps." },
  },
  "academics/curriculum": {
    section: "Academics",
    title: "A pathway from Nursery to Class 8",
    subtitle: "Learning grows from playful exploration to strong foundations and critical thinking.",
    image: image("photo-1509062522246-3755977927d7"),
    intro: "Amayra Public School welcomes learners from Nursery through Class 8, for ages 2 to 14. Its Early Years, Primary and Middle wings reflect a gradual progression in how children explore and learn.",
    highlights: [
      { title: "Early Years", body: "Play-based exploration, movement and creativity", label: "Discover" },
      { title: "Primary", body: "Patiently developed literacy and numeracy", label: "Build" },
      { title: "Middle", body: "Questions, tested ideas and critical thinking", label: "Apply" },
    ],
    sections: [
      { title: "Learning through exploration", body: "In Early Years, play, movement and creativity help children build confidence and a readiness to try new things." },
      { title: "Foundations for what comes next", body: "Primary learning gives literacy and numeracy careful attention. In the Middle wing, students are encouraged to ask questions and explain their reasoning across STEM, languages and more." },
    ],
  },
  "academics/attendance-rules": {
    section: "Academics",
    title: "Family information",
    subtitle: "Our school team can answer questions about attendance, student routines and day-to-day expectations.",
    image: image("photo-1427504494785-3a9ca7044f45"),
    intro: "Families sometimes need details about attendance, absence reporting or the school day. Contact the office for the current guidance that applies to your child.",
    highlights: [
      { title: "Attendance", body: "Ask the school office about the current attendance guidance", label: "Get guidance" },
      { title: "Absence", body: "Contact the school for the preferred way to report an absence", label: "Stay connected" },
      { title: "Daily routines", body: "Confirm student schedules and expectations with the team", label: "Plan ahead" },
    ],
    sections: [
      { title: "Speak with the school", body: "The public school information does not specify attendance thresholds or an absence procedure. Please contact the school directly for current policies and practical guidance." },
      { title: "Office hours", body: "The admissions office and front desk are available Monday to Saturday, 8:30 AM to 3:30 PM. These are office hours, not published student-day timings." },
    ],
    cta: { label: "Contact the school", href: "/contact", note: "Call or email with questions about attendance and school routines." },
  },
  "academics/labs": {
    section: "Academics",
    title: "Questions, ideas and discovery",
    subtitle: "Middle-wing learning encourages students to test ideas and explain their reasoning across STEM, languages and more.",
    image: image("photo-1532094349884-543bc11b234d"),
    intro: "Academic curiosity grows when children can ask questions, explore possibilities and make sense of what they discover. Amayra's learning approach encourages this progression across its three wings.",
    highlights: [
      { title: "Ask", body: "Begin with questions about how things work", label: "Curiosity" },
      { title: "Test", body: "Try ideas and notice what happens", label: "Exploration" },
      { title: "Explain", body: "Share reasoning across STEM, languages and more", label: "Understanding" },
    ],
    sections: [
      { title: "Build confidence to explore", body: "Play, movement and creativity support young learners as they discover new things and practise trying again." },
      { title: "Think critically", body: "Older students are encouraged to test ideas and explain their reasoning. Contact the school for information about specific facilities, equipment or class arrangements." },
    ],
  },
  "programs/mid-brain": {
    section: "Programs",
    title: "Early exploration through play",
    subtitle: "Play, movement and creativity help young learners build confidence and try new things.",
    image: image("photo-1503454537195-1dcabb73ffb9"),
    intro: "Amayra describes Early Years learning as play-based. Exploration and creative experiences give children opportunities to discover, participate and grow in confidence.",
    highlights: [
      { title: "Play", body: "Explore ideas in a joyful, age-aware way", label: "Discover" },
      { title: "Move", body: "Use movement as part of early exploration", label: "Participate" },
      { title: "Create", body: "Make room for imagination and expression", label: "Imagine" },
    ],
    sections: [
      { title: "A confident first step", body: "Early exploration is designed to help young learners feel comfortable trying new things and building readiness for the next stage." },
      { title: "Ask about age and class", body: "For current admission availability and age/class placement, contact the admissions team directly." },
    ],
    cta: { label: "Enquire about Early Years", href: "/admissions/apply", note: "Share your child's age and the class you are considering." },
  },
  "programs/robotics-coding": {
    section: "Programs",
    title: "Critical thinking and STEM",
    subtitle: "Older students are encouraged to ask questions, test ideas and explain their reasoning.",
    image: image("photo-1581091226825-a6a2a5aee158"),
    intro: "The Middle wing builds academic curiosity through critical thinking across STEM, languages and more. The emphasis is on exploring ideas and understanding how to reason about them.",
    highlights: [
      { title: "Ask questions", body: "Identify what you want to understand", label: "Curiosity" },
      { title: "Test ideas", body: "Explore possibilities and learn from what happens", label: "Inquiry" },
      { title: "Explain reasoning", body: "Communicate how you reached an idea", label: "Thinking" },
    ],
    sections: [
      { title: "Learning beyond one subject", body: "Critical thinking can connect ideas across STEM, languages and other areas of learning." },
      { title: "Ask about specific activities", body: "The public school information does not list particular robotics or coding courses. Contact the school for current program and facility details." },
    ],
    cta: { label: "Ask about learning at Amayra", href: "/contact", note: "Our team can share current information about classes and activities." },
  },
  "programs/co-curricular": {
    section: "Programs",
    title: "Foundational skills and creativity",
    subtitle: "Patient support for literacy and numeracy gives children a secure base for future learning.",
    image: image("photo-1501386761578-eac5c94b800a"),
    intro: "A secure foundation helps children take on new learning with confidence. Amayra highlights literacy and numeracy, taught with patience, as central to the Primary wing.",
    highlights: [
      { title: "Literacy", body: "Build language and reading foundations", label: "Communicate" },
      { title: "Numeracy", body: "Develop confidence with numbers and ideas", label: "Reason" },
      { title: "Creativity", body: "Make space for expression and new approaches", label: "Create" },
    ],
    sections: [
      { title: "Learning at each child's pace", body: "The school's approach recognises that children grow at different rates and aims to give them a secure base for the years ahead." },
      { title: "Find out what's available", body: "Contact the school for current details about classes, activities and age-group arrangements." },
    ],
  },
  "admissions/process": {
    section: "Admissions",
    title: "Four simple steps to join Amayra",
    subtitle: "A clear process gives your family time to ask questions and feel at ease.",
    image: image("photo-1529390079861-591de354faf5"),
    intro: "Admissions are open to enquiries for Nursery through Class 8. The school team guides families from a first campus tour to registration.",
    highlights: [
      { title: "Book a tour", body: "Arrange a campus walkthrough during the school term", label: "Step 01" },
      { title: "Submit the form", body: "Share your child's details, age and class of interest", label: "Step 02" },
      { title: "Family meeting", body: "Talk with the team about your child's learning and needs", label: "Step 03" },
      { title: "Complete documents", body: "Gather requested records and finish registration", label: "Step 04" },
    ],
    sections: [
      { title: "Start with a conversation", body: "Send an admission enquiry or book an in-person campus walkthrough. The admissions team can answer questions about enrollment and transfers." },
      { title: "Complete the requested records", body: "The school team will guide your family about the records needed to complete registration. Contact the office for current class availability, fees and document details." },
    ],
    cta: { label: "Start an admission enquiry", href: "/admissions/apply", note: "Tell us your child's age and the class you are considering." },
  },
  "campus-life/events": {
    section: "Campus life",
    title: "A school built on care and curiosity",
    subtitle: "Children are encouraged to explore, build skills and think about the world around them.",
    image: image("photo-1501386761578-eac5c94b800a"),
    intro: "Amayra's public information focuses on a learning experience where children feel safe, known and encouraged. Learning develops from play and creativity to foundational skills and critical thinking.",
    highlights: [
      { title: "Explore", body: "Early learners build confidence through play and creativity", label: "Early Years" },
      { title: "Build", body: "Primary learners strengthen literacy and numeracy", label: "Primary" },
      { title: "Question", body: "Middle learners test ideas and explain their reasoning", label: "Middle" },
    ],
    sections: [
      { title: "Learn together", body: "The school's pathway supports children as they move through Early Years, Primary and Middle learning." },
      { title: "Ask about current activities", body: "For current event dates, activities and participation details, please check with the school office." },
    ],
    cta: { label: "See the learning pathway", href: "/academics/curriculum", note: "Discover the three wings from Nursery to Class 8." },
  },
  "campus-life/student-council": {
    section: "Campus life",
    title: "Growing through the Middle wing",
    subtitle: "Older learners are encouraged to think critically and explain their reasoning.",
    image: image("photo-1529390079861-591de354faf5"),
    intro: "As children grow, they are invited to ask questions, test ideas and share how they reached their conclusions across STEM, languages and more.",
    highlights: [
      { title: "Think critically", body: "Consider ideas and ask thoughtful questions", label: "Explore" },
      { title: "Test and learn", body: "Try ideas and reflect on what happens", label: "Discover" },
      { title: "Share reasoning", body: "Explain thinking clearly to others", label: "Communicate" },
    ],
    sections: [
      { title: "Learning for ages 2 to 14", body: "The school's Nursery to Class 8 pathway is organised into Early Years, Primary and Middle wings." },
      { title: "Ask about current opportunities", body: "Contact the school for information about specific clubs, leadership roles or student activities." },
    ],
  },
};
