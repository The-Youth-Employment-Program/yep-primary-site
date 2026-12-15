import Link from "next/link";
import { Layout } from "../../components/Layout";
import { Seo } from "../../components/Seo";
import { tinaField, useTina } from "tinacms/dist/react";
import { client } from "../../tina/__generated__/client";
import { YepHead } from "../../components/YepHead";
import { YepFoot } from "../../components/YepFoot";
import { isPublishedArticle } from "../../lib/locations";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function Newsletters(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const newsletters = (data.articleConnection.edges ?? []).filter(
    ({ node }) => node.__typename === "ArticleNewsletter" && isPublishedArticle(node)
  );

  return (
    <Layout>
      <Seo title="Newsletters" description="Annual updates and stories from across the Youth Employment Program." />
      <YepHead />
      <main className='mx-0 sm:mx-10 md:mx-20 lg:mx-24 2xl:mx-52'>
        <div className="mt-16 max-w-3xl">
          <h1 className="text-2xl font-semibold tracking-wide">Newsletters</h1>
          <p className="mt-3 text-salmon-dark-g2">
            Annual updates and stories from across the Youth Employment Program.
          </p>
        </div>

        {newsletters.length === 0 && (
          <p className="my-16 text-salmon-dark-g2">No newsletters have been published yet. Check back soon.</p>
        )}

        <div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {newsletters.map(({ node }) => (
            <Link
              key={node.id}
              href={`/articles/${node._sys.filename}`}
              className="rounded-lg p-6 shadow-md hover:shadow-lg"
            >
              <h2 className="text-xl font-medium" data-tina-field={tinaField(node, "subtitle")}>
                {node.subtitle}
              </h2>
              {formatDate(node.date) && (
                <p className="mt-2 text-sm uppercase tracking-wide text-salmon-tan" data-tina-field={tinaField(node, "date")}>
                  {formatDate(node.date)}
                </p>
              )}
              <span className="mt-4 inline-flex items-center text-salmon-red hover:text-salmon-tan tracking-wider uppercase font-semibold">
                Read newsletter
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="ml-2 w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

        <Link href="/articles" className="inline-block mt-10 text-salmon-red hover:text-salmon-tan underline">
          Back to articles
        </Link>
      </main>
      <YepFoot />
    </Layout>
  );
}

export const getStaticProps = async () => {
  const { data, query, variables } = await client.queries.articleConnection();

  return {
    props: {
      data,
      query,
      variables,
    },
  };
};
