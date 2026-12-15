import Link from "next/link";
import { Layout } from "../../components/Layout";
import { Seo } from "../../components/Seo";
import { useTina, tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { client } from "../../tina/__generated__/client";
import { YepHead } from "../../components/YepHead";
import { YepFoot } from "../../components/YepFoot";
import { isPublishedArticle } from "../../lib/locations";

export default function ArticleList(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const articles = (data.articleConnection.edges ?? []).filter(
    ({ node }) => node.__typename === "ArticlePost" && isPublishedArticle(node)
  );

  return (
    <Layout>
      <Seo title="Stories from the field" description="Updates, crew stories, and news from the Youth Employment Program." />
      <YepHead />
      <main className='text-salmon-dark-g1 my-10 mx-0 sm:mx-10 md:mx-16 lg:mx-24'>
        <div className="max-w-3xl">
          <h1 className="text-2xl font-semibold tracking-wide">Stories from the field</h1>
          <p className="mt-3 text-salmon-dark-g2">
            Updates, crew stories, and news from the Youth Employment Program.
          </p>
        </div>

        {articles.length === 0 && (
          <p className="my-16 text-salmon-dark-g2">No articles have been published yet. Check back soon.</p>
        )}

        <div className="grid gap-6 mt-10 mx-2 sm:grid-cols-2 xl:grid-cols-3">
          {articles.map(({ node }) => (
            <article key={node.id} className="flex flex-col overflow-hidden rounded-lg shadow-md">
              {node.image && (
                <Link href={`/articles/${node._sys.filename}`}>
                  <img
                    src={node.image}
                    alt={node.title || ""}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full object-cover"
                    data-tina-field={tinaField(node, "image")}
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/articles/${node._sys.filename}`}>
                    <h2 className="text-xl font-medium" data-tina-field={tinaField(node, "title")}>
                      {node.title}
                    </h2>
                  </Link>
                  {node.branch?.branch && (
                    <span className="shrink-0 px-2 py-1 text-xs uppercase tracking-wide font-semibold text-salmon-tan border border-salmon-tan rounded">
                      {node.branch.branch}
                    </span>
                  )}
                </div>
                <div className="mt-3 text-salmon-dark-g2 line-clamp-4" data-tina-field={tinaField(node, "body")}>
                  <TinaMarkdown
                    content={node.body}
                    components={{
                      h1: props => <h1 className="hidden" {...props} />,
                      h2: props => <h2 className="hidden" {...props} />,
                      p: props => <p {...props} />,
                    }}
                  />
                </div>
                <Link
                  href={`/articles/${node._sys.filename}`}
                  className="flex items-center mt-4 text-salmon-red hover:text-salmon-tan tracking-wider uppercase font-semibold text-lg"
                >
                  Read
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="ml-2 w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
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
