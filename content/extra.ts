/**
 * Client copy that is not in site.ts: the "What we do", "Our approach" and
 * "Our work" pages of neemlogic.com, kept word for word.
 */
import { operate } from "./site";

export const whatWeDo = {
  eyebrow: "What we do",
  title: "The unfair advantage for growing businesses.",
};

export const services = [
  {
    label: "Agentic AI",
    title: "Building AI-enabled business processes",
    text: operate.text,
    tags: ["Procurement", "Inventory", "Supply chain", "Accounting"],
  },
  {
    label: "Custom software",
    title: "Custom application development",
    text: "Purpose-built applications engineered with AI-augmented practices — delivering production-grade software in a fraction of traditional timelines.",
    tags: ["ADLC delivery", "Modern, clean stacks", "Modernisation & extension"],
  },
  {
    label: "Enterprise platforms",
    title: "Enterprise applications: Oracle · ServiceNow · Salesforce",
    text: "Implement, optimise, and extend leading enterprise platforms — with AI-forward configurations that turn systems of record into systems of action.",
    tags: ["Oracle", "ServiceNow", "Salesforce"],
  },
  {
    label: "Talent & capacity",
    title: "Technology workforce",
    text: "Embedded specialists, pods, and managed capacity — giving you flexible access to the engineering, data, and AI talent your roadmap demands.",
    tags: ["Embedded specialists", "Pods", "Managed capacity"],
  },
];

export const approach = {
  label: "Our approach",
  line: "Four phases. Measurable outcomes at every stage.",
  cta: "Book an ops assessment",
};

export const workCta = {
  title: "Running on disconnected tools too?",
  text: "Tell us how your business runs today and we will show you the fastest path to a connected, AI-enabled operation.",
  link: "Read the case study",
};

/** Active Green Products case study, at a glance. */
export const activeGreen = [
  ["4", "manufacturing units"],
  ["~1 lakh", "sq ft/month"],
  ["2", "regional hubs"],
  ["0", "dispatches against unpaid orders"],
];
