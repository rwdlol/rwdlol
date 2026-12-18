import type * as ui from "@rwdlol/ui";

/*
 * One short sentence for every component. TypeScript tells you if one is missing.
 *
 *   Button: "Something to press, or a link that looks like a button.",
 *
 * The old sentences are saved in backup/book/descriptions.ts.
 */
export const descriptions: { [Name in keyof typeof ui]: string } = {
  /* the first version, restored from backup/ */
  Accordion: "A list of questions that open and close.",
  Alert: "A message that must be seen.",
  Breadcrumbs: "Shows where this page is.",
  Button: "Something to press, or a link that looks like a button.",
  Card: "A small box with a title, a text and a link.",
  DeviceMockup: "A page shown on an iPhone, an iPad or a MacBook.",
  Input: "One field of a form, with its label and its error.",
  LanguageSwitcher: "Links to the same page in other languages.",
  Link: "A link inside a text.",
  SegmentedControl: "A few choices side by side, where one is chosen.",
  SignLanguageVideo: "A video in sign language that opens when asked.",
  Switch: "A setting you turn on or off.",
  Footer: "The end of every page.",
  Form: "A form that checks the fields and sends them to your API.",
  Header: "The name of the website and its menu.",
  Hero: "The big welcome part of a start page.",
  PageTitle: "The big title at the start of a page.",
  Section: "One part of a page with its heading.",
  SideMenu: "The menu next to the text of a sub page.",
  SideNav: "A menu on the side for websites with many pages.",
  AppLandingPage: "A start page for an app.",
  CompanyLandingPage: "A start page for a company.",
  ServiceLandingPage: "A start page for one service.",
  Default: "The frame around every page.",
  HouseLayout: "The smallest layout, for a small website.",
  NavigationalBalanceLayout: "For middle sized websites, with breadcrumbs.",
  MultiLevelNavigationLayout: "For big websites with many services.",
  SubPageLayout: "A page deep inside a website, with a side menu.",

  /* components */
  ActionButton: "A button with normal, hover, click, focus and off looks. It can be primary, secondary or dark.",
  TextField: "A text field with a label above it, drawn after the design pictures.",
  Textarea: "A big text field for longer texts.",
  Radio: "One choice out of many, shown as a row with a round mark.",
  Checkbox: "A yes or no choice, shown as a row with a square mark.",
  DateInput: "Three small fields for day, month and year.",
  FaqList: "Questions that open to show the answer.",
  CouponDialog: "A ticket-shaped dialog with an offer, a countdown and a button that shows the code.",
  ProductPicks: "A list of recommended products, each with a logo, a short reason and a button.",

  /* parts */
  ServiceHeader: "The top of a service page: dark bar, menu, a message bar, a back link and the title.",
  ShareBar: "Buttons to print, share and listen, a language switch and a panel with share links.",
  SiteFooter: "A dark footer with link lists, social links, legal links and credits.",

  /* sections */
  ProjectDetails: "A short title with facts like year and place, and small tags.",
  SearchCategories: "A dark search page with a search field, quick links and a grid of categories.",
  TeamMember: "A portrait next to a name, a short text and a role.",
  LandingNav: "The top bar of a landing page with the logo, links and one button.",
  LandingHero: "The first block of a landing page: a heading, a short text, buttons and a picture.",
  LogoStrip: "A row of logos that shows who trusts you.",
  FeatureCards: "Grey cards that each show one feature. The first card can be wide.",
  StatRow: "Big numbers with a small label under each.",
  StepCards: "Three cards that show the steps of how it works.",
  WhyChoose: "Four short points with an icon, a title and a text.",
  ReviewCards: "Cards with stars and a short opinion from a customer.",
  PricingPlans: "Price cards. The plan with a badge is shown bigger.",
  ComparisonTable: "A table with check marks that compares the plans.",
  CtaBanner: "A box with a heading and buttons that asks for the next step.",
  FaqSection: "A heading on the left and a list of questions on the right.",
  LandingFooter: "The footer of a landing page with the logo, link lists and the copyright line.",
  ProviderSummary: "The top of a review page: name, score, prices, places and the main button.",
  DataTable: "A card with a table, for example plans or test results.",
  CouponList: "Cards with a code, a description and a button.",
  AlternativesGrid: "Pairs of names that compare two products.",

  /* pages */
  BaseLayout: "The frame of every page: head, skip link, header, hero, content, footer.",
  SaasLandingPage: "A whole landing page for a software product, made of the landing sections.",
  AppDownloadPage: "A whole landing page for a mobile app, with a picture next to the heading.",
  PricingPage: "A whole pricing page: plans, proof, comparison table, reviews and questions.",
  ProviderReviewPage: "A whole review page for one company: score, plans, coupons, questions and alternatives.",

  /* sections/library */
  NavbarBlock: "The top bar of a website. Three looks: simple, centered and stacked.",
  HeroBlock: "The first block of a page. Three looks: centered, split and on a dark background.",
  FeatureBlock: "Shows what you offer. Four looks: columns, picture left, picture right and steps.",
  CtaBlock: "Asks for the next step. Two looks: centered and split.",
  ContactBlock: "A contact form with name, email, message and a consent check box.",
  PricingBlock: "Three plans side by side with their price and features.",
  FaqBlock: "Questions and answers. Two looks: stacked and with the heading on the side.",
  TestimonialBlock: "What customers say. Two looks: one big quote or three cards.",
  LogoBlock: "A heading and a row of company names.",
  BlogBlock: "A list of blog posts. Two looks: cards and rows.",
  GalleryBlock: "A grid of pictures. Two looks: equal squares and mixed sizes.",
  TeamBlock: "The people of your team. Two looks: cards and compact.",
  FooterBlock: "The end of a website. Two looks: link columns and with a newsletter form.",
  /* webapp */
  TodoPage: "The to-do screen: clocks, a task list for today and a focus timer.",
  CalendarPage: "The calendar screen with a full month.",
  CalendarDaysPage: "The calendar screen with three days next to each other.",
  AppNav: "The top bar of the web app with the tabs and the focus button.",
  ClockCard: "A small box with the time of one city, or a box to add a new one.",
  TaskList: "A list of tasks with check boxes and a button to add a new task.",
  FocusTimer: "A big countdown with modes, buttons that add time and a start button.",
  CalendarMonth: "A table that shows the days of one month and their tasks.",
};
