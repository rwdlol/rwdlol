import type * as ui from "@rwdlol/ui";
import type { ComponentProps } from "astro/types";

/* One list for every component of @rwdlol/ui. TypeScript checks each value. */
type Examples = {
  [Name in keyof typeof ui]: (ComponentProps<(typeof ui)[Name]> & {
    /* The text written between the tags: <Button>this</Button> */
    slotText?: string;
  })[];
};

/*
 * Sample values for the book. You do not write the component again,
 * you only say which values to show it with.
 * Every { ... } in a list is shown one time.
 *
 * The texts are only samples. Your website writes the real texts.
 */

/* ---- samples used by more than one page ---- */
const nav = {
  logo: "Brand",
  links: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#steps" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQs", href: "#faq" },
  ],
  ctaLabel: "Get started",
  ctaHref: "#",
};

const buttons = [
  { label: "Primary action", href: "#" },
  { label: "Secondary action", href: "#", variant: "secondary" as const },
];

const logos = {
  label: "We are partnered with more than 50 companies around the globe.",
  logos: ["Logoipsum", "IPSUM", "Loogo", "Acme", "Globex"],
};

const features = {
  title: "Features",
  intro: "Group your core features by real user benefits.",
  items: [
    { title: "Feature 1", text: "Say what the customer can achieve with it." },
    { title: "Feature 2", text: "Let your pictures do the heavy lifting." },
    { title: "Feature 3", text: "Keep the text short and clear." },
    { title: "Feature 4", text: "One idea in every card." },
  ],
};

const why = {
  title: "Why choose us",
  items: [
    { title: "Fast setup", text: "Ready in a few minutes." },
    { title: "Great support", text: "People answer your questions." },
    { title: "Fair prices", text: "No surprise costs." },
    { title: "Safe data", text: "Your data stays yours." },
  ],
};

const reviews = {
  title: "Reviews",
  starsLabel: "stars",
  reviews: [
    { text: "We finally know which features matter to our users.", name: "Nina", place: "Germany" },
    { text: "The insights are game-changing and very fast.", name: "Jordan", place: "Iraq" },
    { text: "Super clean and intuitive. Everything in one place.", name: "Priya", place: "Sweden" },
    { text: "We stopped using spreadsheets completely.", name: "Lucas", place: "France" },
  ],
};

const faqItems = [
  { question: "Question 1", answer: "A short and honest answer.", open: true },
  { question: "Question 2", answer: "Another short answer." },
  { question: "Question 3", answer: "Answer three." },
  { question: "Question 4", answer: "Answer four." },
];

const faq = { title: "Frequently asked questions", intro: "Answer the silent doubts early.", items: faqItems };

const plans = [
  {
    name: "Starter",
    price: "$9",
    period: "/month",
    features: ["Feature 1", "Feature 2", "Feature 3"],
    buttonLabel: "Choose Starter",
    href: "#",
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    badge: "Most popular",
    text: "For growing teams.",
    features: ["Everything in Starter", "Feature 4", "Feature 5", "Feature 6"],
    buttonLabel: "Choose Pro",
    href: "#",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    features: ["Everything in Pro", "Feature 7", "Feature 8"],
    buttonLabel: "Choose Enterprise",
    href: "#",
  },
];

const cta = {
  title: "Start today",
  text: "End with a bold call to action.",
  buttons: [{ label: "Get started", href: "#" }],
};

const landingFooter = {
  logo: "Brand",
  text: "A short sentence about your brand.",
  columns: [
    { title: "Pages", links: [{ label: "Home", href: "#" }, { label: "Pricing", href: "#" }] },
    { title: "Contact", links: [{ label: "Email", href: "#" }, { label: "Support", href: "#" }] },
  ],
  copyright: "© 2026 Company name. All rights reserved.",
  legalLinks: [
    { label: "Privacy policy", href: "#" },
    { label: "Terms & conditions", href: "#" },
  ],
};

const siteFooter = {
  siteName: "gov.example",
  columns: [
    [
      { label: "Budget", href: "#" },
      { label: "National Day", href: "#" },
      { label: "Explainers", href: "#", external: true },
    ],
    [
      { label: "About us", href: "#" },
      { label: "Together, for better", href: "#", external: true },
    ],
  ],
  reachTitle: "Reach us",
  social: [
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
  contactLinks: [
    { label: "Contact", href: "#" },
    { label: "Feedback", href: "#", external: true },
  ],
  copyright: "© 2026 Government. Last updated 4 June 2026",
  legalLinks: [
    { label: "Report vulnerability", href: "#", external: true },
    { label: "Privacy statement", href: "#" },
    { label: "Terms of use", href: "#" },
  ],
  credits: [
    { title: "Made with", name: "Isomer" },
    { title: "Built by", name: "Open Products" },
  ],
};

const appNav = {
  label: "Main",
  items: [
    { label: "Todo", href: "#" },
    { label: "Calender", href: "#" },
    { label: "Settings", href: "#" },
  ],
  focusLabel: "Focus",
  focusHref: "#",
};

const tasks = {
  heading: "today",
  tasks: [
    { label: "Coding Dashboard", selected: true },
    { label: "Styling Timer" },
    { label: "Adding Timer Alg", done: true },
  ],
  addLabel: "Add new task",
  editLabel: "Edit",
  deleteLabel: "Delete",
};

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const december = [
  [null, ...[1, 2, 3, 4, 5, 6].map((day) => ({ day }))],
  [7, 8, 9, 10, 11, 12, 13].map((day) =>
    day === 8
      ? { day, tasks: ["Coding Dashboard", "Styling Timer"], moreLabel: "more..." }
      : { day },
  ),
  [14, 15, 16, 17, 18, 19, 20].map((day) => ({ day })),
  [21, 22, 23, 24, 25, 26, 27].map((day) => ({ day })),
  [28, 29, 30, 31].map((day) => ({ day })).concat([]),
];
const calendarWeeks = december.map((week) => {
  const full: ({ day: number; tasks?: string[]; moreLabel?: string } | null)[] = [...week];
  while (full.length < 7) full.push(null);
  return full;
});

const providerFaq = {
  title: "Frequently asked questions",
  items: [
    { question: "Can the plans handle high-traffic websites?", answer: "Yes. The cloud and VPS plans scale with your traffic.", open: true },
    { question: "What is the uptime guarantee?", answer: "99.9 percent, written in the terms." },
    { question: "Is there a money-back guarantee?", answer: "Yes, for the first 30 days." },
  ],
};


/* The parts every landing page needs. */
const landing: Pick<
  ComponentProps<typeof ui.CompanyLandingPage>,
  "page" | "header" | "footer"
> = {
  page: {
    lang: "en",
    dir: "ltr",
    title: "Example",
    description: "An example landing page.",
    robots: "noindex, nofollow",
  },
  header: {
    siteName: "Example",
    homeHref: "#top",
    links: [{ label: "Contact", href: "#content" }],
    menuLabel: "Menu",
    navigationLabel: "Main",
  },
  footer: {
    links: [{ label: "Privacy", href: "#top" }],
    copyright: "Example",
    navigationLabel: "Footer",
  },
};

/* A menu with three levels, for the bigger layouts. */
const bigMenu: ComponentProps<typeof ui.Header> = {
  siteName: "City office",
  homeHref: "#top",
  menuLabel: "Menu",
  navigationLabel: "Main",
  links: [
    {
      label: "Services",
      href: "#content",
      links: [
        {
          label: "Passport",
          href: "#content",
          links: [{ label: "Lost passport", href: "#content" }],
        },
        { label: "Parking permit", href: "#content" },
      ],
    },
    {
      label: "Health",
      href: "#content",
      links: [{ label: "Dental care", href: "#content" }],
    },
    { label: "Contact", href: "#content" },
  ],
};

const trail: ComponentProps<typeof ui.Breadcrumbs> = {
  label: "Breadcrumbs",
  items: [
    { label: "Start", href: "#top" },
    { label: "Services", href: "#content" },
    { label: "Passport" },
  ],
};

const sideMenu: ComponentProps<typeof ui.SideMenu> = {
  label: "In this section",
  back: { label: "Services", href: "#content" },
  groups: [
    {
      title: "Passport",
      links: [
        { label: "New passport", href: "#content" },
        {
          title: "Lost or stolen",
          links: [{ label: "Report it", href: "#content" }],
        },
      ],
    },
    { title: "Parking", links: [{ label: "Permit", href: "#content" }] },
  ],
};

const navLinks = [
  { label: "Link one", href: "#" },
  { label: "Link two", href: "#" },
  { label: "Link three", href: "#" },
];
const threeItems = [
  { title: "Short heading here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Short heading here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Short heading here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
];
const blogPosts = [1, 2, 3].map((n) => ({
  tag: "Category",
  title: `Blog title heading ${n} will go here`,
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  author: "Full name",
  date: "11 Jan 2026",
  readTime: "5 min read",
  href: "#",
}));
const teamMembers = [1, 2, 3, 4].map(() => ({ name: "Full name", role: "Job title", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." }));

export const examples: Examples = {
  /* ---- the first version, restored from backup/ ---- */
  Accordion: [
    {
      name: "questions",
      items: [
        { title: "How long does it take?", text: "About 10 working days." },
        { title: "What do I need?", text: "Your ID card." },
      ],
    },
  ],
  Alert: [
    {
      type: "info",
      title: "Please note",
      message: "The office opens at 8:00.",
    },
    { type: "success", title: "Sent", message: "We got your message." },
    {
      type: "warning",
      title: "Maintenance",
      message: "The website is closed on Saturday.",
    },
    { type: "error", title: "Error", message: "Please check your entries." },
    {
      title: "Text between the tags",
      slotText: "You can write the message like this too.",
    },
  ],
  Breadcrumbs: [trail],
  Button: [
    { slotText: "Continue" },
    { label: "Cancel", color: "white" },
    { label: "Delete", color: "red" },
    { label: "Small link", size: "small", href: "#top" },
  ],
  Card: [
    {
      title: "Parking permit",
      text: "You can apply online.",
      href: "#top",
      linkLabel: "Read more",
    },
    {
      title: "Library card",
      slotText: "This text is written between the tags.",
      href: "#top",
      linkLabel: "Get a library card",
    },
  ],
  Input: [
    { name: "name", label: "Full name", required: true },
    {
      name: "email",
      type: "email",
      label: "Email address",
      hint: "We only use it to reply.",
    },
    { name: "message", label: "Your message", bigBox: true },
  ],
  LanguageSwitcher: [
    {
      label: "Choose a language",
      currentCode: "en",
      languages: [
        { code: "en", name: "English", href: "#top", direction: "ltr" },
      ],
    },
  ],
  Link: [
    { label: "Privacy policy", href: "#top" },
    {
      label: "Astro website",
      href: "https://astro.build",
      newTab: true,
      newTabLabel: "(opens in a new tab)",
    },
    { href: "#top", slotText: "Read about parking" },
  ],
  SignLanguageVideo: [
    {
      video: "/videos/sign-language-demo.mp4",
      title: "Our services in sign language",
      openLabel: "Watch in sign language",
      downloadLabel: "Download the video",
    },
  ],
  Form: [
    {
      name: "contact",
      action: "/api/contact",
      fields: [
        {
          name: "name",
          label: "Full name",
          errorMessage: "Enter your full name",
          autocomplete: "name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          label: "Email address",
          errorMessage: "Enter an email address",
          required: true,
        },
        {
          name: "message",
          label: "Your message",
          errorMessage: "Write a message",
          bigBox: true,
          required: true,
        },
      ],
      submitLabel: "Send",
      errorTitle: "There is a problem",
      errorMessage: "Please correct the marked fields.",
      successTitle: "Sent",
      successMessage: "Thank you.",
      failureTitle: "Not sent",
      failureMessage: "Please try again later.",
    },
  ],
  Footer: [
    {
      navigationLabel: "Footer",
      copyright: "© 2026 City Services",
      links: [
        { label: "Legal notice", href: "#top" },
        { label: "Privacy", href: "#top" },
      ],
    },
  ],
  Header: [
    {
      siteName: "City Services",
      homeHref: "#top",
      menuLabel: "Menu",
      navigationLabel: "Main menu",
      links: [
        { label: "Services", href: "#services" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
  Hero: [
    {
      title: "Online services",
      text: "Apply for permits and book appointments.",
      buttonLabel: "View services",
      buttonHref: "#top",
    },
  ],
  Default: [
    {
      lang: "en",
      dir: "ltr",
      title: "Example page",
      description: "How the frame of a page looks.",
      robots: "noindex, nofollow",
    },
  ],
  Switch: [
    { label: "Email me updates", name: "updates" },
    { label: "Large text", name: "large-text", checked: true },
  ],
  DeviceMockup: [
    { device: "phone" },
    { device: "tablet" },
    { device: "desktop" },
  ],
  SegmentedControl: [
    {
      label: "Period",
      name: "period",
      selected: "week",
      options: [
        { label: "Day", value: "day" },
        { label: "Week", value: "week" },
        { label: "Month", value: "month" },
      ],
    },
  ],
  PageTitle: [
    {
      category: "Services",
      title: "Apply for a passport",
      text: "What you need to bring and how long it takes.",
    },
  ],
  Section: [{ title: "Opening hours", text: "Monday to Friday, 8 to 16." }],
  SideMenu: [sideMenu],
  SideNav: [
    {
      title: "City office",
      subtitle: "Help and forms",
      homeHref: "/",
      groups: [
        {
          title: "Pages",
          links: [
            {
              title: "Landing pages",
              links: [
                { label: "Company landing page", href: "/company/" },
                { label: "App landing page", href: "/app/" },
                { label: "Service landing page", href: "/service/" },
              ],
            },
          ],
        },
        {
          title: "Help",
          links: [{ label: "Contact", href: "/contact/" }],
        },
      ],
      menuLabel: "Menu",
      navigationLabel: "Services",
    },
  ],
  CompanyLandingPage: [
    {
      ...landing,
      hero: {
        title: "We build for your city",
        text: "Roads, schools and homes since 1990.",
        buttonLabel: "Talk to us",
        buttonHref: "#content",
      },
      servicesTitle: "What we do",
      services: [
        { title: "Roads", text: "Safe streets for everyone.", href: "#content", linkLabel: "See roads" },
        { title: "Schools", text: "Bright rooms to learn in.", href: "#content", linkLabel: "See schools" },
        { title: "Homes", text: "Houses that save energy.", href: "#content", linkLabel: "See homes" },
      ],
    },
  ],
  AppLandingPage: [
    {
      ...landing,
      hero: {
        title: "Your city in one app",
        text: "Book appointments and follow your requests.",
        buttonLabel: "Get the app",
        buttonHref: "#content",
      },
      featuresTitle: "What you can do",
      features: [
        { title: "Appointments", text: "Choose a day and a time." },
        { title: "Messages", text: "Get news about your request." },
      ],
      questionsTitle: "Common questions",
      questions: {
        name: "app-questions",
        items: [{ title: "Is the app free?", text: "Yes, it is free." }],
      },
    },
  ],
  ServiceLandingPage: [
    {
      ...landing,
      hero: {
        title: "Apply for a parking permit",
        text: "It takes about five minutes.",
        buttonLabel: "Start",
        buttonHref: "#content",
      },
      stepsTitle: "How it works",
      steps: [
        { title: "Fill in the form", text: "We need your email." },
        { title: "Wait for our answer", text: "We answer in five days." },
      ],
      formTitle: "Apply now",
      form: {
        name: "permit",
        action: "/api/permit",
        fields: [
          { name: "email", type: "email", label: "Email", errorMessage: "Enter your email", required: true },
        ],
        submitLabel: "Send",
        errorTitle: "There is a problem",
        errorMessage: "Please correct the marked fields.",
        successTitle: "Sent",
        successMessage: "We will answer soon.",
        failureTitle: "Not sent",
        failureMessage: "Please try again later.",
      },
    },
  ],
  HouseLayout: [
    {
      ...landing,
      hero: {
        title: "Community house",
        text: "Courses, a library and a youth club under one roof.",
        buttonLabel: "See events",
        buttonHref: "#content",
      },
    },
  ],
  NavigationalBalanceLayout: [
    {
      page: landing.page,
      header: bigMenu,
      breadcrumbs: trail,
      hero: { title: "Passport" },
      related: {
        title: "Explore also",
        links: [
          { label: "Fees", href: "#content" },
          { label: "Opening hours", href: "#content" },
        ],
      },
      footer: landing.footer,
    },
  ],
  MultiLevelNavigationLayout: [
    {
      page: landing.page,
      header: {
        ...bigMenu,
        sectionTitle: "Health and social services",
        topBar: {
          label: "Other websites",
          links: [
            { label: "News", href: "#top" },
            { label: "Jobs", href: "#top" },
          ],
        },
        languages: {
          label: "Choose a language",
          currentCode: "en",
          languages: [
            { code: "en", name: "English", href: "#top", direction: "ltr" },
            { code: "de", name: "Deutsch", href: "#top", direction: "ltr" },
            { code: "ar", name: "العربية", href: "#top", direction: "rtl" },
          ],
        },
      },
      breadcrumbs: trail,
      hero: {
        title: "Health and social services",
        text: "Find the services of your city.",
      },
      cardsTitle: "Our pages",
      cards: [
        { title: "Health stations", text: "See a nurse or a doctor.", href: "#content", linkLabel: "Health stations" },
        { title: "Dental care", text: "Book a dentist.", href: "#content", linkLabel: "Dental care" },
        { title: "Mental health", text: "Talk to someone.", href: "#content", linkLabel: "Mental health" },
      ],
      allLinksTitle: "All our services",
      allLinks: [
        { label: "Health care", href: "#content" },
        { label: "Senior services", href: "#content" },
        { label: "Social support", href: "#content" },
      ],
      footer: landing.footer,
    },
  ],
  SubPageLayout: [
    {
      page: landing.page,
      header: bigMenu,
      breadcrumbs: trail,
      sideMenu,
      title: "Passport",
      text: "What you need to bring and how long it takes.",
      footer: landing.footer,
    },
  ],

  /* ---- components/ui ---- */
  ActionButton: [
    { label: "Continue" },
    { label: "Continue", variant: "secondary" },
    { label: "Continue", variant: "dark" },
    { label: "Disabled", disabled: true },
    { label: "Disabled", variant: "secondary", disabled: true },
  ],
  TextField: [
    { label: "Title", name: "title-empty" },
    { label: "Title", name: "title-filled", value: "Text" },
    { label: "Title", name: "title-disabled", disabled: true },
  ],
  Textarea: [
    { label: "Comment", name: "comment-empty" },
    {
      label: "Comment",
      name: "comment-filled",
      value: "A tax return is a document in which people report the income they received.",
    },
    { label: "Comment", name: "comment-disabled", disabled: true },
  ],
  Radio: [
    { label: "Item", name: "radio", value: "a" },
    { label: "Item", name: "radio", value: "b", checked: true },
    { label: "Item", name: "radio", value: "c", disabled: true },
  ],
  Checkbox: [
    { label: "Item", name: "check-a" },
    { label: "Item", name: "check-b", checked: true },
    { label: "Item", name: "check-c", disabled: true },
  ],
  DateInput: [
    { legend: "Date", name: "empty", dayLabel: "Day", monthLabel: "Month", yearLabel: "Year" },
    { legend: "Date", name: "filled", dayLabel: "Day", monthLabel: "Month", yearLabel: "Year", day: "19", month: "10", year: "1990" },
    { legend: "Date", name: "off", dayLabel: "Day", monthLabel: "Month", yearLabel: "Year", disabled: true },
  ],
  FaqList: [{ items: faqItems }],

  /* ---- components/dialog ---- */
  CouponDialog: [
    {
      tone: "blue",
      brand: "Shopname",
      badge: { top: "2$", bottom: "VPS" },
      partner: "Partner × Shopname",
      title: "VPS hosting for just $2!",
      text: "Get 55% off the plans and the performance you need for less.",
      offerLabel: "Limited time offer!",
      countdown: ["23", "54", "06"],
      buttonLabel: "Show code",
      closeLabel: "Close",
    },
    {
      tone: "purple",
      brand: "Brandname",
      badge: { top: "15%", bottom: "Exclusive" },
      partner: "Partner × Brandname",
      title: "67% off VPS hosting + 15% coupon code",
      text: "Power your next project with fast storage and complete control.",
      offerLabel: "Limited time offer!",
      countdown: ["24", "00", "00"],
      buttonLabel: "Show code",
      closeLabel: "Close",
    },
    {
      tone: "light",
      brand: "Hostname",
      title: "First month at just $0.01!",
      checklist: ["Money back within 30 days", "Ultra-fast speeds, low renewal costs", "Support 24/7 via phone, email and chat"],
      tags: ["Exclusive deal", "Verified"],
      offerLabel: "Limited time offer!",
      countdown: ["00", "14", "45"],
      buttonLabel: "Show code",
      closeLabel: "Close",
    },
    {
      tone: "dark",
      brand: "Cloudname",
      badge: { top: "20%", bottom: "OFF" },
      partner: "Partner × Cloudname",
      title: "Get up to 20% off VPS plans",
      text: "Power your projects with high-performance VPS hosting at a lower cost.",
      offerLabel: "Limited time offer!",
      countdown: ["23", "59", "52"],
      buttonLabel: "Show code",
      closeLabel: "Close",
    },
  ],
  ProductPicks: [
    {
      title: "Our top tested picks",
      picks: [
        { logo: "accu", tagline: "Best for building multiple sites on the cheap", name: "AccuWeb Hosting", availability: "Available at AccuWeb Hosting", buttonLabel: "Check price", href: "#", expandLabel: "Expand pros & cons", details: "Pros: cheap plans. Cons: basic support." },
        { logo: "Hostwinds", logoColor: "#0a67c9", tagline: "Best for cheap shared hosting", name: "Hostwinds", availability: "Available at Hostwinds", buttonLabel: "Check price", href: "#", expandLabel: "Expand pros & cons" },
        { logo: "IONOS", logoColor: "#003d8f", tagline: "Best for cheap VPS hosting", name: "Ionos", availability: "Available at IONOS", buttonLabel: "Check price", href: "#", expandLabel: "Expand pros & cons" },
      ],
    },
  ],

  /* ---- parts ---- */
  ServiceHeader: [
    {
      siteName: "GOS.RU",
      agency: "Federal Agency for Railway Transport",
      topLinks: [{ label: "Language", href: "#" }, { label: "City", href: "#" }],
      userName: "Konstantin Petrov",
      notifications: 2,
      navigation: [
        { label: "Agency", href: "#" },
        { label: "Activities", href: "#", current: true },
        { label: "Services", href: "#" },
        { label: "Open data", href: "#" },
      ],
      menuLabel: "Menu",
      alert: { tone: "error", text: "This service is not available in your region" },
      backLabel: "Services",
      backHref: "#",
      title: "Kindergarten registration",
      text: "Accepting applications, registering and sending children to kindergarten.",
    },
    {
      siteName: "GOS.RU",
      agency: "Federal Agency",
      topLinks: [],
      navigation: [],
      notifications: 1,
      menuLabel: "Menu",
      alert: { tone: "warning", text: "This service is only for people aged 14 or older" },
      backLabel: "Services",
      backHref: "#",
      title: "Getting a passport",
    },
  ],
  ShareBar: [
    {
      printLabel: "Print",
      shareLabel: "Share",
      listenLabel: "Listen",
      language: "FR - Français",
      panelTitle: "Share this page",
      panelLinks: [
        { label: "Facebook", href: "#" },
        { label: "X", href: "#" },
        { label: "Linkedin", href: "#" },
        { label: "Email", href: "#", kind: "mail" },
        { label: "Copy link", href: "#", kind: "link" },
      ],
      closeLabel: "Close",
    },
  ],
  SiteFooter: [siteFooter],

  /* ---- sections ---- */
  ProjectDetails: [
    {
      eyebrow: "Cover",
      title: "Discovering a new height in home through an innovative, beautifully simple way to build.",
      facts: [
        { label: "Year", value: "2025" },
        { label: "With", value: "Studio name" },
        { label: "For", value: "Cover" },
        { label: "Location", value: "Los Angeles, California" },
        { label: "Recognition", value: "SiteInspire" },
      ],
      tags: ["Development", "Headless", "Sanity", "Studio"],
    },
  ],
  SearchCategories: [
    {
      title: "Search",
      searchLabel: "Search",
      searchPlaceholder: "Search podcasts, programs and more",
      chipsTitle: "News",
      chips: [
        { label: "Latest news", href: "#" },
        { label: "News from the Echo", href: "#" },
        { label: "Sport", href: "#" },
        { label: "Science", href: "#" },
        { label: "Ask about news", href: "#", beta: "BETA" },
      ],
      categoriesTitle: "Explore our categories",
      categories: [
        { label: "Children", href: "#", color: "#8a2be2" },
        { label: "Documentary", href: "#", color: "#2e8b57" },
        { label: "Drama", href: "#", color: "#d6303a" },
        { label: "Economy and tech", href: "#", color: "#1e3fae" },
        { label: "History", href: "#", color: "#e0b030" },
        { label: "Humor", href: "#", color: "#3fb5c4" },
        { label: "Health", href: "#", color: "#e8892f" },
        { label: "Philosophy", href: "#", color: "#1f4f6e" },
      ],
    },
  ],
  TeamMember: [
    {
      name: "Robin Faraj",
      text: "Full-stack builder with an eye for craft. Robin architects the tools and interfaces that make complex AI feel effortless.",
      role: "Co-founder, Engineering",
    },
  ],

  /* ---- sections of a landing page ---- */
  LandingNav: [nav],
  LandingHero: [
    { title: "High converting heading comes here", text: "Make your value clear in one or two lines.", buttons },
    { layout: "split", badge: "Rated no. 1 app of 2025", title: "High converting heading", text: "Use a clear headline and app store buttons.", buttons, note: "200K+ downloads" },
  ],
  LogoStrip: [logos],
  FeatureCards: [features, { ...features, highlightFirst: true }],
  StatRow: [{ stats: [{ value: "55%", label: "Data 1" }, { value: "55%", label: "Data 2" }, { value: "55%", label: "Data 3" }, { value: "55%", label: "Data 4" }] }],
  StepCards: [{ title: "How it works", steps: [{ title: "Step 1", text: "Connect your product." }, { title: "Step 2", text: "Track what happens." }, { title: "Step 3", text: "Act on the insights." }] }],
  WhyChoose: [why],
  ReviewCards: [reviews, { ...reviews, look: "ticket" }],
  PricingPlans: [
    { title: "Pricing", intro: "No one likes surprise costs.", plans },
    { title: "Pricing", billing: { monthly: "Monthly", yearly: "Annual", discount: "20%" }, plans },
  ],
  ComparisonTable: [
    {
      title: "Compare the plans",
      plans: ["Basic", "Pro", "Enterprise"],
      highlight: 1,
      yesLabel: "Included",
      noLabel: "Not included",
      rows: [
        { label: "Feature 1", values: [true, true, true] },
        { label: "Feature 2", values: [true, true, true] },
        { label: "Feature 3", values: [false, true, true] },
        { label: "Feature 4", values: [false, true, true] },
      ],
    },
  ],
  CtaBanner: [cta, { ...cta, look: "value", title: "Call to value", text: "Show the value first." }],
  FaqSection: [faq],
  LandingFooter: [landingFooter],
  ProviderSummary: [
    {
      breadcrumbs: [{ label: "Home", href: "#" }, { label: "Hosting companies", href: "#" }, { label: "Hostname review", href: "#" }],
      name: "Hostname Review",
      subtitle: "Expert analysis with verified user reviews",
      intro: "I tested this host across four products, running real benchmarks and live support conversations.",
      score: "5.0",
      starsLabel: "5 of 5 stars",
      basedOn: "Based on expert ratings and 2,470 user reviews",
      pricingTitle: "Pricing",
      pricing: [
        { label: "Shared hosting", range: "$0.00 - $6.79" },
        { label: "VPS", range: "$0.00 - $22.09" },
        { label: "Dedicated server", range: "$0.00 - $6.39" },
        { label: "Cloud hosting", range: "$0.00 - $23.99" },
      ],
      locationsTitle: "Server locations",
      locations: ["Mumbai", "Phoenix", "Boston", "Brasilia"],
      buttonLabel: "Visit Hostname",
      href: "#",
      couponsLabel: "Available coupons",
      couponsCount: 23,
    },
  ],
  DataTable: [
    {
      title: "Hosting plans",
      text: "Compare features, pricing and find the perfect fit for your website.",
      columns: ["Type", "Location", "CPU", "Storage", "RAM", "Price"],
      rows: [
        ["VPS", "Stockholm, Sweden", "AMD Epyc 7702p", "35 GB", "2 GB", "$7/mo"],
        ["VPS", "Stockholm, Sweden", "AMD Epyc 7702p", "50 GB", "3 GB", "$10/mo"],
        ["VPS", "Stockholm, Sweden", "AMD Epyc 7702p", "85 GB", "4 GB", "$15/mo"],
      ],
      actionLabel: "Buy",
    },
  ],
  CouponList: [
    {
      title: "Coupons",
      text: "Save more on your hosting plan with the latest coupons.",
      coupons: [
        { code: "SAVE5", description: "First 50 customers, 5% perpetual discount.", usedLabel: "Used 0 times", buttonLabel: "Get this deal!", href: "#" },
        { code: "50OFF", description: "50% off the first month.", usedLabel: "Used 0 times", buttonLabel: "Get this deal!", href: "#" },
      ],
    },
  ],
  AlternativesGrid: [
    {
      title: "Alternatives",
      versus: "vs",
      pairs: [
        { left: "Bluehost", right: "Hostname", href: "#" },
        { left: "IONOS", right: "Hostname", href: "#" },
        { left: "GoDaddy", right: "Hostname", href: "#" },
      ],
    },
  ],

  /* ---- pages ---- */
  BaseLayout: [{ title: "Home", description: "A sample page" }],
  SaasLandingPage: [
    {
      title: "SaaS landing page",
      nav,
      hero: { title: "High converting heading comes here", text: "Make your value clear in one or two lines.", buttons },
      logos,
      features,
      stats: { stats: [{ value: "55%", label: "Data 1" }, { value: "55%", label: "Data 2" }, { value: "55%", label: "Data 3" }, { value: "55%", label: "Data 4" }] },
      steps: { title: "How it works", steps: [{ title: "Step 1", text: "Connect." }, { title: "Step 2", text: "Track." }, { title: "Step 3", text: "Act." }] },
      why,
      integrations: { logos: ["IPSUM", "Logoipsum", "Loogo", "Acme"] },
      reviews,
      pricing: { title: "Pricing", plans },
      faq,
      cta,
      footer: landingFooter,
    },
  ],
  AppDownloadPage: [
    {
      title: "App landing page",
      nav,
      hero: { badge: "Rated no. 1 app of 2025", title: "High converting heading comes here", text: "Use a clear headline and app store buttons.", buttons: [{ label: "Download App", href: "#" }, { label: "Download App", href: "#" }], note: "200K+ downloads" },
      logos,
      features: { ...features, items: features.items.slice(0, 3) },
      why,
      reviews,
      faq,
      cta,
      footer: landingFooter,
    },
  ],
  PricingPage: [
    {
      title: "Pricing page",
      nav,
      pricing: { title: "[Desired outcome] - [Objection]", intro: "Expand on what makes your product special.", billing: { monthly: "Monthly", yearly: "Annual", discount: "20%" }, plans },
      logos: { logos: ["Logoipsum", "IPSUM", "Loogo", "Acme", "Globex"] },
      stats: { stats: [{ value: "10,000+", label: "creators onboarded" }, { value: "$3M", label: "processed last month" }] },
      comparison: {
        title: "Compare the plans",
        plans: ["Basic", "Pro", "Enterprise"],
        highlight: 1,
        yesLabel: "Included",
        noLabel: "Not included",
        rows: [
          { label: "Feature 1", values: [true, true, true] },
          { label: "Feature 2", values: [true, true, true] },
          { label: "Feature 3", values: [false, true, true] },
        ],
      },
      reviews: { ...reviews, title: "Testimonials" },
      cta: { title: "Call-to-value", text: "Start closing deals today.", buttons: [{ label: "Try it free for 14 days", href: "#" }] },
      faq: { title: "FAQ", items: faqItems },
      footer: landingFooter,
    },
  ],
  ProviderReviewPage: [
    {
      title: "Provider review",
      nav,
      summary: {
        breadcrumbs: [{ label: "Home", href: "#" }, { label: "Hosting companies", href: "#" }, { label: "Hostname review", href: "#" }],
        name: "Hostname Review",
        subtitle: "Expert analysis with verified user reviews",
        intro: "I tested this host across four products, running real benchmarks and live support conversations.",
        score: "5.0",
        starsLabel: "5 of 5 stars",
        basedOn: "Based on expert ratings and 2,470 user reviews",
        pricingTitle: "Pricing",
        pricing: [{ label: "Shared hosting", range: "$0.00 - $6.79" }, { label: "VPS", range: "$0.00 - $22.09" }],
        locationsTitle: "Server locations",
        locations: ["Mumbai", "Phoenix", "Boston", "Brasilia"],
        buttonLabel: "Visit Hostname",
        href: "#",
        couponsLabel: "Available coupons",
        couponsCount: 23,
      },
      tables: [
        {
          title: "Hosting plans",
          columns: ["Type", "Location", "CPU", "Storage", "RAM", "Price"],
          rows: [
            ["VPS", "Stockholm, Sweden", "AMD Epyc 7702p", "35 GB", "2 GB", "$7/mo"],
            ["VPS", "Stockholm, Sweden", "AMD Epyc 7702p", "50 GB", "3 GB", "$10/mo"],
          ],
          actionLabel: "Buy",
        },
      ],
      coupons: {
        title: "Coupons",
        coupons: [{ code: "SAVE5", description: "5% perpetual discount.", usedLabel: "Used 0 times", buttonLabel: "Get this deal!", href: "#" }],
      },
      faq: providerFaq,
      alternatives: { title: "Alternatives", versus: "vs", pairs: [{ left: "Bluehost", right: "Hostname", href: "#" }, { left: "IONOS", right: "Hostname", href: "#" }, { left: "GoDaddy", right: "Hostname", href: "#" }] },
      help: { title: "Need help finding the right host?", text: "Answer a few simple questions.", buttons: [{ label: "Start hosting search", href: "#", variant: "primary" }] },
      disclosure: "This site provides independent reviews. Compensation does not influence our ratings.",
      footer: siteFooter,
    },
  ],

  /* ---- sections/library ---- */
  NavbarBlock: [
    { variant: "simple", logo: "Brand", links: navLinks, buttons: [{ label: "Button", href: "#" }], menuLabel: "Menu" },
    { variant: "centered", logo: "Brand", links: navLinks, buttons: [{ label: "Button", href: "#" }], menuLabel: "Menu" },
    { variant: "stacked", logo: "Brand", links: navLinks, menuLabel: "Menu" },
  ],
  HeroBlock: [
    { variant: "centered", tagline: "Tagline", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", buttons: buttons },
    { variant: "split", tagline: "Tagline", title: "Medium length heading goes here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", buttons: buttons },
    { variant: "background", title: "Medium length heading goes here", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", buttons: [{ label: "Button", href: "#", variant: "secondary" }] },
  ],
  FeatureBlock: [
    { variant: "columns", tagline: "Tagline", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet.", items: threeItems, button: { label: "Button", href: "#" } },
    { variant: "image-left", tagline: "Tagline", title: "Medium length heading goes here", items: threeItems },
    { variant: "image-right", tagline: "Tagline", title: "Medium length heading goes here", items: threeItems },
    { variant: "steps", title: "How it works", items: threeItems },
  ],
  CtaBlock: [
    { variant: "centered", title: "Medium length heading goes here", text: "Lorem ipsum dolor sit amet.", buttons: buttons },
    { variant: "split", title: "Medium length heading goes here", text: "Lorem ipsum dolor sit amet.", buttons: buttons },
  ],
  ContactBlock: [
    { title: "Contact us", text: "Lorem ipsum dolor sit amet.", nameLabel: "Name", emailLabel: "Email", messageLabel: "Message", consentLabel: "I accept the terms", submitLabel: "Submit", action: "#" },
  ],
  PricingBlock: [
    { title: "Pricing plan", text: "Lorem ipsum dolor sit amet.", plans: plans.map((plan) => ({ name: plan.name, price: plan.price, period: plan.period, text: "Lorem ipsum dolor sit amet.", features: plan.features, buttonLabel: plan.buttonLabel, href: plan.href })) },
  ],
  FaqBlock: [
    { variant: "stacked", title: "FAQs", text: "Lorem ipsum dolor sit amet.", items: faqItems, more: { title: "Still have questions?", text: "Lorem ipsum dolor sit amet.", buttonLabel: "Contact", href: "#" } },
    { variant: "side", title: "FAQs", text: "Lorem ipsum dolor sit amet.", items: faqItems },
  ],
  TestimonialBlock: [
    { variant: "single", starsLabel: "5 of 5 stars", quotes: [{ text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", name: "Name Surname", role: "Position, Company" }] },
    { variant: "cards", title: "Customer testimonials", starsLabel: "5 of 5 stars", quotes: [1, 2, 3].map(() => ({ text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", name: "Name Surname", role: "Position, Company" })) },
  ],
  LogoBlock: [{ title: "Used by the world's best companies", logos: ["Webflow", "Relume", "Logoipsum", "Acme", "Globex", "Initech"] }],
  BlogBlock: [
    { variant: "cards", tagline: "Blog", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet.", posts: blogPosts, viewAll: { label: "View all", href: "#" } },
    { variant: "list", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet.", posts: blogPosts },
  ],
  GalleryBlock: [
    { variant: "grid", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet.", images: [1, 2, 3, 4, 5, 6].map((n) => ({ alt: `Picture ${n}` })) },
    { variant: "mixed", title: "Short heading goes here", text: "Lorem ipsum dolor sit amet.", images: [1, 2, 3, 4, 5, 6].map((n) => ({ alt: `Picture ${n}` })) },
  ],
  TeamBlock: [
    { variant: "cards", tagline: "Team", title: "Meet our team", text: "Lorem ipsum dolor sit amet.", members: teamMembers },
    { variant: "compact", title: "Meet our team", text: "Lorem ipsum dolor sit amet.", members: teamMembers },
  ],
  FooterBlock: [
    { variant: "columns", logo: "Brand", columns: landingFooter.columns, copyright: "© 2026 Brand. All rights reserved.", legalLinks: landingFooter.legalLinks },
    { variant: "newsletter", logo: "Brand", columns: landingFooter.columns, newsletter: { title: "Subscribe", text: "Join our newsletter.", emailLabel: "Email", buttonLabel: "Subscribe", action: "#" }, copyright: "© 2026 Brand. All rights reserved.", legalLinks: landingFooter.legalLinks },
  ],

  /* ---- webapp ---- */
  AppNav: [{ ...appNav, items: [{ label: "Todo", href: "#", current: true }, { label: "Calender", href: "#" }, { label: "Settings", href: "#" }] }],
  ClockCard: [
    { city: "Berlin, Germany", time: "03:32:00 PM", zone: "GMT+3 - 08 December 2025" },
    { city: "Erbil, Iraq", time: "05:32:00 PM", offset: "+2h", zone: "GMT+3 - 08 December 2025", removeLabel: "Remove" },
    { add: "Add New" },
  ],
  TaskList: [{ ...tasks, previousLabel: "Previous day", nextLabel: "Next day" }],
  FocusTimer: [
    { modes: ["Focus", "Short Break", "Long Break"], time: "25:00", additions: ["+25 min", "+10 min", "+5 min", "+1 min"], startLabel: "Start" },
  ],
  CalendarMonth: [{ title: "December 2025", previousLabel: "Previous month", nextLabel: "Next month", weekdays, weeks: calendarWeeks }],
  TodoPage: [
    {
      title: "Todo",
      nav: { ...appNav, items: [{ label: "Todo", href: "#", current: true }, { label: "Calender", href: "#" }, { label: "Settings", href: "#" }] },
      clocks: [
        { city: "Berlin, Germany", time: "03:32:00 PM", zone: "GMT+3 - 08 December 2025" },
        { city: "Erbil, Iraq", time: "05:32:00 PM", offset: "+2h", zone: "GMT+3 - 08 December 2025", removeLabel: "Remove" },
        { add: "Add New" },
      ],
      tasks: { ...tasks, previousLabel: "Previous day", nextLabel: "Next day" },
      timer: { modes: ["Focus", "Short Break", "Long Break"], time: "25:00", additions: ["+25 min", "+10 min", "+5 min", "+1 min"], startLabel: "Start" },
    },
  ],
  CalendarPage: [
    {
      title: "Calender",
      nav: { ...appNav, items: [{ label: "Todo", href: "#" }, { label: "Calender", href: "#", current: true }, { label: "Settings", href: "#" }] },
      month: { title: "December 2025", previousLabel: "Previous month", nextLabel: "Next month", weekdays, weeks: calendarWeeks },
    },
  ],
  CalendarDaysPage: [
    {
      title: "Calender days",
      nav: { ...appNav, items: [{ label: "Todo", href: "#" }, { label: "Calender", href: "#", current: true }, { label: "Settings", href: "#" }] },
      rangeTitle: "December 07, 2025 - December 09, 2025",
      previousLabel: "Previous days",
      nextLabel: "Next days",
      days: [
        { ...tasks, heading: "December 07, 2025", tasks: [{ label: "homework" }] },
        { ...tasks, heading: "December 08, 2025" },
        { ...tasks, heading: "December 09, 2025", tasks: [{ label: "homework" }] },
      ],
    },
  ],
};
