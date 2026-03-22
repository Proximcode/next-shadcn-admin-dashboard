import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Realm Music Backstage",
  version: packageJson.version,
  copyright: `© ${currentYear}, Realm Music Backstage.`,
  meta: {
    title: "Realm Music Backstage - Modern Next.js Dashboard Starter Template",
    description:
      "Realm Music Backstage is a modern, open-source dashboard starter template built with Next.js 16, Tailwind CSS v4, and shadcn/ui. Perfect for SaaS apps, admin panels, and internal tools—fully customizable and production-ready.",
  },
};
