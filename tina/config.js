import { defineConfig } from "tinacms";
import page from "./collections/page";
import article from "./collections/article";
import contact from "./collections/contact";
import team from "./collections/team";
import jobs from "./collections/jobs";
import stripeContent from "./collections/stripe-content";

// Accept both the current NEXT_PUBLIC_* names and the legacy TINA_PUBLIC_*
// names so local dev, CI, and TinaCloud all resolve the same credentials.
const clientId =
  process.env.NEXT_PUBLIC_TINA_CLIENT_ID ||
  process.env.TINA_PUBLIC_CLIENT_ID ||
  "";
const token = process.env.TINA_TOKEN || "";
const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.TINA_PUBLIC_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF || // Vercel branch env
  process.env.HEAD || // Netlify branch env
  "";

export const config = defineConfig({
  clientId,
  branch,
  token,
  media: {
    // If you wanted cloudinary do this
    // loadCustomStore: async () => {
    //   const pack = await import("next-tinacms-cloudinary");
    //   return pack.TinaCloudCloudinaryMediaStore;
    // },
    // this is the config for the tina cloud media store
    tina: {
      publicFolder: "public",
      mediaRoot: "uploads",
    },
  },
  build: {
    publicFolder: "public", // The public asset folder for your framework
    outputFolder: "admin", // within the public folder
  },
  schema: {
    collections: [page, article, contact, team, jobs, stripeContent],
  },
});

export default config;
