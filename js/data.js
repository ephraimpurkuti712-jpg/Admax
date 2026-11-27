/**
 * ============================================================================
 * ADMAX EDUCATION - HOMEPAGE DATA MODULE
 * Edit this file to update Hero slides, Study Abroad destinations, Services,
 * or Student Testimonials without touching the HTML structure.
 *
 * PHOTO SWAP NOTE:
 * Replace the Unsplash URLs below with your own local image paths inside
 * `assets/images/` (e.g. "assets/images/hero-1.jpg").
 * ============================================================================
 */

/* ==================== HERO SLIDES DATA ==================== */
const HERO_SLIDES = [
  {
    id: 1,
    title: "Best Education Consultant in Nepal",
    subtitle: "Expert overseas study counseling, university admissions, and visa guidance.",
    // SWAP PHOTO HERE: Replace with local banner e.g. "assets/images/hero-1.jpg"
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80",
    alt: "University graduation and international campus students"
  },
  {
    id: 2,
    title: "Study Abroad",
    subtitle: "Unlock top-ranked universities across the USA, UK, Canada, Australia, and Europe.",
    // SWAP PHOTO HERE: Replace with local banner e.g. "assets/images/hero-2.jpg"
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80",
    alt: "Students walking across a historic university campus"
  },
  {
    id: 3,
    title: "Study Abroad",
    subtitle: "Personalized test preparation for IELTS, PTE, OET, TOEFL, GRE, and German.",
    // SWAP PHOTO HERE: Replace with local banner e.g. "assets/images/hero-3.jpg"
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80",
    alt: "International students studying together in a modern library"
  }
];

/* ==================== STUDY ABROAD DESTINATIONS (15 COUNTRIES) ==================== */
const DESTINATIONS = [
  {
    slug: "united-states",
    name: "United States",
    tag: "United States",
    region: "english",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/usa.jpg"
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "The United States stands as a top choice for international students due to its robust economy, lively campus atmosphere, and diverse, flexible, and high-quality academic offerings. With bustling cities and stunning natural landscapes, the US promises an enchanting experience for students.",
    highlights: ["World-leading research universities", "Flexible STEM & OPT work pathways", "Vibrant multicultural campus life"]
  },
  {
    slug: "canada",
    name: "Canada",
    tag: "Canada",
    region: "english",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/canada.jpg"
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Canada is widely acclaimed as a premier destination for international study, offering safety, a world-class education system, ample opportunities, dynamic urban life, and picturesque landscapes across ten provinces and three territories.",
    highlights: ["Post-graduation work permit options", "Safe, welcoming communities", "Globally recognized degrees & diplomas"]
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    tag: "United Kingdom",
    region: "english",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/uk.jpg"
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "The UK boasts some of the world's oldest and most prestigious universities, consistently ranked among the best globally. Offering diverse courses in engineering, science, business, law, finance, art, and design, the UK provides an excellent learning environment with generous scholarship schemes.",
    highlights: ["1-year Master's & 3-year Bachelor's", "Graduate Route post-study work visa", "Prestigious Russell Group institutions"]
  },
  {
    slug: "australia",
    name: "Australia",
    tag: "Australia",
    region: "english",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/australia.jpg"
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Australia emerges as a youthful, dynamic, and hospitable nation, offering not only top-tier education but also an exhilarating lifestyle. With a perfect blend of academic excellence and abundant opportunities for professional advancement, Australia stands out as an irresistible destination.",
    highlights: ["High graduate employability rates", "Part-time work rights while studying", "Top-ranked Group of Eight universities"]
  },
  {
    slug: "lithuania",
    name: "Lithuania",
    tag: "Lithuania",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/lithuania.jpg"
    image: "https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Lithuania, nestled in the Baltic region of Northern Europe, offers high-quality education, diverse English-taught study programs, and affordability. With relatively low tuition fees and living costs compared to other European destinations, it is a welcoming hub for international students.",
    highlights: ["Affordable European tuition & living", "Wide selection of English programs", "Schengen area travel access"]
  },
  {
    slug: "hungary",
    name: "Hungary",
    tag: "Hungary",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/hungary.jpg"
    image: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Located in the heart of Central Europe, Hungary combines centuries-old academic traditions with modern research facilities in cities like Budapest, Debrecen, and Pecs, offering strong programs in medicine, engineering, and business.",
    highlights: ["Stipendium Hungaricum scholarships", "Renowned medical & tech programs", "Rich Central European culture"]
  },
  {
    slug: "germany",
    name: "Germany",
    tag: "Germany",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/germany.jpg"
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Germany is Europe's powerhouse for engineering, technology, and research, renowned for public universities with low or zero tuition fees, strong industry links, and excellent post-study career prospects.",
    highlights: ["Low/no tuition at public universities", "18-month post-study job seeker visa", "German language training available at Admax"]
  },
  {
    slug: "italy",
    name: "Italy",
    tag: "Italy",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/italy.jpg"
    image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Home to some of the oldest universities in the world, Italy offers exceptional programs in architecture, fashion, design, business, and engineering alongside regional need-based scholarships and rich cultural heritage.",
    highlights: ["Generous regional DSU scholarships", "World-leading design & arts hubs", "Growing catalog of English-taught degrees"]
  },
  {
    slug: "spain",
    name: "Spain",
    tag: "Spain",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/spain.jpg"
    image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Spain offers a vibrant and diverse cultural experience, world-renowned universities, and a high-quality education system. From Madrid to Barcelona, students find top programs in arts, sciences, business, and engineering.",
    highlights: ["Vibrant student cities like Madrid & Barcelona", "Top-ranked international business schools", "Warm climate & welcoming culture"]
  },
  {
    slug: "uae",
    name: "UAE",
    tag: "UAE",
    region: "other",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/uae.jpg"
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "The UAE is rapidly emerging as an attractive study destination with prestigious international universities establishing state-of-the-art campuses. With a promising economy and abundant career opportunities, it offers strong value for graduates.",
    highlights: ["Global branch campuses in Dubai & Abu Dhabi", "Tax-free career & internship market", "Fast-track student visa processing"]
  },
  {
    slug: "ireland",
    name: "Ireland",
    tag: "Ireland",
    region: "english",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/ireland.jpg"
    image: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Ireland offers a dynamic environment where tradition meets innovation. With English as the primary language of instruction and a thriving tech and pharmaceutical hub, Ireland opens doors to internships, research, and global industry leaders.",
    highlights: ["European headquarters for global tech giants", "2-year stay-back option for graduates", "100% English-speaking EU nation"]
  },
  {
    slug: "norway",
    name: "Norway",
    tag: "Norway",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/norway.jpg"
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Known for stunning fjords, high quality of life, and innovative teaching methods, Norway offers high-standard universities with English-taught programs and a strong commitment to sustainability and research.",
    highlights: ["Innovative Nordic academic standards", "Safe, progressive society", "Strong focus on sustainability & energy"]
  },
  {
    slug: "finland",
    name: "Finland",
    tag: "Finland",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/finland.jpg"
    image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Finland offers a captivating blend of natural beauty, technological innovation, and one of the world's most progressive education systems. Finnish universities emphasize creativity, critical thinking, research, and student well-being.",
    highlights: ["Globally admired education model", "English-taught Bachelor's & Master's", "Early-bird & merit scholarships"]
  },
  {
    slug: "georgia",
    name: "Georgia",
    tag: "About Georgia",
    region: "other",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/georgia.jpg"
    image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Located at the crossroads of Europe and Asia in the Caucasus region, Georgia is known for its historic capital Tbilisi, welcoming culture, and affordable English-medium universities especially popular for medical and healthcare studies.",
    highlights: ["Popular hub for MBBS & medical degrees", "Simple admissions & low living costs", "Historic, hospitable student life in Tbilisi"]
  },
  {
    slug: "albania",
    name: "Albania",
    tag: "About Albania",
    region: "europe",
    // SWAP PHOTO HERE: Replace with "assets/images/destinations/albania.jpg"
    image: "https://images.unsplash.com/photo-1555990538-1e6c89d9b73d?auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Albania is a peaceful and developing European country located in the Balkan region. It offers a safe environment, friendly people, and a modern lifestyle, making it an attractive destination for international students.",
    highlights: ["Affordable European cost of living", "Growing international university programs", "Friendly Mediterranean hospitality"]
  }
];

/* ==================== OUR SERVICES (6 CARDS) ==================== */
const SERVICES = [
  {
    icon: "compass",
    title: "Study Abroad Counseling",
    description:
      "Our experienced study abroad counselors help you make informed decisions that align with your academic background, personal interests, and long-term career goals. We provide personalized guidance to ensure you choose the right country, university, and pathway for your future."
  },
  {
    icon: "book-open-check",
    title: "Right Course Advice",
    description:
      "Choosing the right course is a crucial step toward a successful career. Our academic advisors offer expert, personalized course guidance based on your interests, aptitude, and future career aspirations, helping you make confident and well-informed choices."
  },
  {
    icon: "graduation-cap",
    title: "University Application Processing",
    description:
      "Our dedicated admissions specialists manage the entire university application process for you. From selecting suitable institutions to preparing and submitting strong applications, we ensure your profile stands out and maximizes your chances of acceptance."
  },
  {
    icon: "file-check-2",
    title: "Visa Application Assistance",
    description:
      "We simplify the visa application process with expert, step-by-step guidance. From document preparation to final submission, our team ensures accuracy and compliance, increasing your chances of visa approval and reducing unnecessary stress."
  },
  {
    icon: "award",
    title: "Scholarship Assistance",
    description:
      "We help students explore and secure scholarship opportunities to support their education abroad. Our team guides you through eligibility checks, application procedures, and documentation to maximize your chances of receiving financial assistance."
  },
  {
    icon: "clipboard-check",
    title: "Test Preparation",
    description:
      "We understand the importance of standardized tests for studying abroad. Our test preparation support helps students achieve competitive scores in exams such as IELTS, PTE, TOEFL, and other required tests, strengthening their overall application profile."
  }
];

/* ==================== STUDENT TESTIMONIALS ==================== */
const TESTIMONIALS = [
  {
    name: "Vikash Yadav",
    subtitle: "UK Student Visa",
    // SWAP PHOTO HERE: Replace with local student photo e.g. "assets/images/testimonials/vikash.jpg"
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    paragraphs: [
      "Hello everyone, my name is Vikash Yadav. I recently got my UK Student Visa with the help of ADMAX International Education Consultancy.",
      "My experience with ADMAX was really good. From selecting the right university to preparing my documents and guiding me through the visa process, the team supported me at every step.",
      "They were always available whenever I had questions and made the whole process much easier and smoother for me.",
      "I would like to thank the entire ADMAX team for their guidance and support. If you are planning to study in the UK, I definitely recommend ADMAX Consultancy. Thank you, ADMAX, and best wishes to everyone planning their study abroad journey!"
    ]
  },
  {
    /* PLACEHOLDER TESTIMONIAL 2 — Replace or remove as needed */
    name: "Aarav Sharma",
    subtitle: "Canada Student Visa (Sample)",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    paragraphs: [
      "ADMAX International Education Consultancy helped me shortlist the right college in Canada and guided my IELTS preparation from day one.",
      "Their step-by-step documentation review and mock interviews gave me complete confidence before my visa submission. Highly recommended for students in Birgunj and Kathmandu!"
    ]
  },
  {
    /* PLACEHOLDER TESTIMONIAL 3 — Replace or remove as needed */
    name: "Priya Adhikari",
    subtitle: "Australia Student Visa (Sample)",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    paragraphs: [
      "From choosing the right course in Australia to securing a partial merit scholarship, the counselors at ADMAX were transparent, supportive, and always responsive.",
      "I am grateful to the entire team for turning my dream of studying overseas into reality."
    ]
  }
];
