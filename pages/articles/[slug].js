import { Layout } from "../../components/Layout";
import { useTina, tinaField } from "tinacms/dist/react";
import { client } from "../../tina/__generated__/client";
import { YepHead } from "../../components/YepHead";
import { YepFoot } from "../../components/YepFoot";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { isPublishedArticle } from "../../lib/locations";
import { richTextToPlainText } from "../../lib/rich-text";
import { Seo } from "../../components/Seo";

const markdownComponents = {
  h1: props => <h1 className="mt-8 mb-3 text-2xl font-semibold" {...props} />,
  h2: props => <h2 className="mt-8 mb-3 text-xl font-semibold" {...props} />,
  h3: props => <h3 className="mt-6 mb-2 text-lg font-semibold" {...props} />,
  p: props => <p className="mt-4 leading-relaxed" {...props} />,
  ul: props => <ul className="mt-4 pl-5 list-disc space-y-2" {...props} />,
  ol: props => <ol className="mt-4 pl-5 list-decimal space-y-2" {...props} />,
  li: props => <li className="leading-relaxed" {...props} />,
  a: props => <a className="text-salmon-red underline hover:text-salmon-tan" {...props} />,
  blockquote: props => <blockquote className="mt-6 border-l-4 border-salmon-tan pl-4 italic" {...props} />,
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function ArticlePost(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const article = data.article;
  const isNewsletter = article.__typename === "ArticleNewsletter";
  const published = isPublishedArticle(article);

  return (
    <Layout>
      <Seo
        title={isNewsletter ? article.subtitle : article.title}
        description={richTextToPlainText(article.body)}
        image={article.image}
        type="article"
      />
      <YepHead />
      <main className='mx-0 sm:mx-10 md:mx-20 lg:mx-24 2xl:mx-52'>
        {!published && (
          <div className="grid m-20 h-96 items-center">
            <p className="text-lg tracking-wide text-center">This article is not published.</p>
          </div>
        )}

        {published && isNewsletter && (
          <article className="max-w-3xl mx-auto my-12 text-salmon-dark-g1">
            <h1 className="text-3xl font-semibold tracking-wide" data-tina-field={tinaField(article, "subtitle")}>
              {article.subtitle}
            </h1>
            {formatDate(article.date) && (
              <p className="mt-2 uppercase tracking-wide text-sm text-salmon-tan" data-tina-field={tinaField(article, "date")}>
                {formatDate(article.date)}
              </p>
            )}
            <div className="mt-8" data-tina-field={tinaField(article, "body")}>
              <TinaMarkdown content={article.body} components={markdownComponents} />
            </div>
          </article>
        )}

        {published && !isNewsletter && (
          <article className="max-w-4xl mx-auto my-12 text-salmon-dark-g1">
            {article.image && (
              <div
                className="h-64 sm:h-96 w-full rounded-lg bg-cover bg-center"
                style={{ backgroundImage: `url('${article.image}')` }}
                data-tina-field={tinaField(article, "image")}
                role="img"
                aria-label={article.title || ""}
              />
            )}
            <h1 className="mt-8 text-3xl font-semibold tracking-wide" data-tina-field={tinaField(article, "title")}>
              {article.title}
            </h1>
            {article.branch?.branch && (
              <p className="mt-2 uppercase tracking-wide text-sm text-salmon-tan">
                From our {article.branch.branch} location
              </p>
            )}
            <div className="mt-6" data-tina-field={tinaField(article, "body")}>
              <TinaMarkdown content={article.body} components={markdownComponents} />
            </div>
          </article>
        )}
      </main>
      <YepFoot />
    </Layout>
  );
}

export const getStaticPaths = async () => {
  const { data } = await client.queries.articleConnection();
  const paths = (data.articleConnection.edges ?? [])
    .filter(({ node }) => isPublishedArticle(node))
    .map(({ node }) => ({ params: { slug: node._sys.filename } }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps = async (ctx) => {
  const { data, query, variables } = await client.queries.article({
    relativePath: ctx.params.slug + ".json",
  });

  if (!isPublishedArticle(data.article)) {
    return { notFound: true };
  }

  return {
    props: {
      data,
      query,
      variables,
    },
  };
};
