import type * as ui from "@rwdlol/ui";
import type { ComponentProps } from "astro/types";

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
 */
export const examples: Examples = {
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
};
