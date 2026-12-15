import Head from "next/head";
import { useRouter } from "next/router";

const SITE_NAME = "Youth Employment Program";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://youthemploymentprogram.org").replace(/\/$/, "");
const DEFAULT_DESCRIPTION =
  "The Youth Employment Program helps young people build leadership, work ethic, and job skills through conservation and community projects.";
const DEFAULT_IMAGE = "/og-image.jpg";

function absoluteUrl(value) {
  if (!value) return `${SITE_URL}${DEFAULT_IMAGE}`;
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

export function Seo({
  title,
  description,
  image,
  type = "website",
  noindex = false,
  path,
}) {
  const router = useRouter();
  const pagePath = (path || router?.asPath || "/").split("?")[0].split("#")[0];
  const canonical = `${SITE_URL}${pagePath.startsWith("/") ? pagePath : `/${pagePath}`}`;
  const fullTitle =
    !title || title === SITE_NAME
      ? SITE_NAME
      : title.includes(SITE_NAME)
        ? title
        : `${title} | ${SITE_NAME}`;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const metaImage = absoluteUrl(image);

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:alt" content={title || SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />
    </Head>
  );
}
