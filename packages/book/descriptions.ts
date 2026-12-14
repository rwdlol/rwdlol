import type * as ui from "@rwdlol/ui";

/* One short sentence for every component. TypeScript tells you if one is missing. */
export const descriptions: { [Name in keyof typeof ui]: string } = {
  Accordion: "A list of questions that open and close.",
  Alert: "A message that must be seen.",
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
  SideNav: "A menu on the side for websites with many pages.",
  AppLandingPage: "A start page for an app.",
  CompanyLandingPage: "A start page for a company.",
  ServiceLandingPage: "A start page for one service.",
  Default: "The frame around every page.",
};
