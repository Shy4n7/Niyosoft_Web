export const site = {
  name: "Niyosoft Technologies",
  shortName: "Niyosoft",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://niyosoft.in",
  tagline: "Transforming Enterprises through Digital Innovation",
  description:
    "Niyosoft Technologies is a software company building mobile apps, websites, online ordering and payment solutions, and providing software installation and IT support.",
  founder: "Ashok Thomas",
  foundedDate: "2021",
  foundedYear: 2021,
  udyam: "UDYAM-TN-03-0129180",
  phone: "+91 79041 53087",
  phoneHref: "tel:+917904153087",
  phone2: "+91 73394 56476",
  phone2Href: "tel:+917339456476",
  whatsappHref: "https://wa.me/917904153087",
  email: "niyosofttechnologies@gmail.com",
  hr: {
    name: "William Christopher",
    role: "Head HR",
    email: "hrniyosofttechnologies@gmail.com",
    photo: "/images/william-christopher.webp",
    /** IT-sector roles from his resume, most recent first. Roles outside IT are left out. */
    experience: [
      {
        role: "Recruitment Manager",
        company: "TechStar Group",
        period: "2021 to 2023",
        summary: "Ran HR operations and vendor management for the branch, and single-handedly hired 35 technically strong recruiters.",
      },
      {
        role: "Senior HR Executive",
        company: "IDC Technologies Solutions India Pvt Ltd",
        period: "2019 to 2021",
        summary: "Handled recruitment and HR administration for the branch, from sourcing on Naukri and LinkedIn to onboarding, benefits and employee engagement.",
      },
      {
        role: "Sourcing and Admin Executive",
        company: "Themesoft Inc",
        period: "2017 to 2018",
        summary: "Managed office administration and employee records, and sourced and scheduled candidates for internal hiring.",
      },
    ],
  },
  address: {
    street: "No 2/281A, Selvaganapathy Nagar, Unjavelampatti",
    locality: "Pollachi",
    region: "Tamil Nadu",
    district: "Coimbatore",
    postalCode: "642003",
    country: "IN",
  },
} as const;

export type Client = {
  name: string;
  /** Logo on a white background, with its pixel size. Clients without one show their initials. */
  logo?: { src: string; width: number; height: number };
  /** Link to our case study for this client, when one is published. */
  href?: string;
};

/** Businesses we have worked with. Only Ganesh Department Stores has a published case study. */
export const clients: readonly Client[] = [
  { name: "Ganesh Department Stores", logo: { src: "/images/client-ganesh-department-stores.webp", width: 183, height: 277 }, href: "/projects/" },
  { name: "Galuku Exports India Pvt. Ltd.", logo: { src: "/images/client-galuku.webp", width: 216, height: 159 } },
];

export type TeamMember = { name: string; role: string; /** Shown as initials until a photo is added. */ photo?: string; bio: string };

/** Developers shown in the auto-sliding "people who build it" carousel. */
export const developers: readonly TeamMember[] = [
  {
    name: "Shyan Paul S",
    role: "Lead Developer",
    photo: "/images/shyan-paul.webp",
    bio: "Shyan leads development at Niyosoft Technologies, building the company's software from client apps to this website. As a Machine Learning Intern at AdroIT Technologies, he built and shipped AI chatbots for real products. He works across AI, computer vision and quantum machine learning, has contributed to PyTorch's official examples, and is IBM certified in machine learning and a Qiskit Advocate.",
  },
  {
    name: "Vishal P",
    role: "Frontend Developer",
    photo: "/images/vishal-p.webp",
    bio: "Vishal builds the screens customers see and use. He turns designs into clean, responsive websites and app interfaces that work smoothly on every phone and computer.",
  },
  {
    name: "Nithin Sachin R",
    role: "Backend & App Developer",
    photo: "/images/nithin-sachin.webp",
    bio: "Nithin works on the systems behind the apps: databases, payments and the logic that keeps orders and data flowing. He makes sure what we build stays secure and dependable as a business grows.",
  },
  {
    name: "Radha Krishnan",
    role: "Scrum Master, ETL Analyst & AI Prompt Analyst",
    photo: "/images/radha-krishnan.webp",
    bio: "Radha keeps projects on track as Scrum Master, running sprints and keeping the team and clients in step. As an ETL and AI Prompt Analyst, he moves and prepares business data and designs the prompts behind our AI tools.",
  },
  {
    name: "Karthikeyan V",
    role: "SAP & ERP Consultant, Web Developer",
    photo: "/images/karthikeyan-v.webp",
    bio: "Karthikeyan brings over 26 years of business experience, from pharmaceutical sales and insurance sales management to SAP Sales and Distribution consulting at VGN Projects. At Niyosoft he connects what a business needs with what the software does, drawing on ERP, Tally and order-to-cash know-how along with Python, HTML, CSS and JavaScript. That helps us build billing, inventory and ordering systems that fit how shops and traders really work.",
  },
  {
    name: "Sam John Edwin Raj J",
    role: "Commercial Ad Film Maker",
    photo: "/images/sam-john-edwin-raj.webp",
    bio: "Sam is a commercial ad film maker who turns a business's story into films and promo videos people want to watch. He plans, shoots and edits the ads, shop films and reels that show our clients' work at its best, and pairs them with the software we build.",
  },
  {
    name: "Samuel Gurudas",
    role: "Video & Content Strategist, UX Designer",
    photo: "/images/samuel-gurudas.webp",
    bio: "Samuel has over 20 years of experience in UX design, product strategy and business storytelling, across startups, enterprise products, AI and healthcare. At Niyosoft the focus is on how our products look and feel, with clear interfaces and websites, and on the podcasts and founder videos that help clients build trust and be seen.",
  },
];

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.district}, ${site.address.region} ${site.address.postalCode}`;

export type NavLink = { href: string; label: string; section?: string };

export const navLinks: readonly NavLink[] = [
  { href: "/#services", label: "Services", section: "services" },
  { href: "/projects/", label: "Projects" },
  { href: "/#about", label: "About Us", section: "about" },
  { href: "/#videos", label: "Videos", section: "videos" },
  { href: "/#contact", label: "Contact", section: "contact" },
];
