import { Layout } from "../../components/Layout";
import { useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { client } from "../../tina/__generated__/client";
import { YepHead } from "../../components/YepHead";
import { YepFoot } from "../../components/YepFoot";
import { isActiveLocation } from "../../lib/locations";
import { richTextToPlainText } from "../../lib/rich-text";
import { Seo } from "../../components/Seo";

export default function Contact(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const location = data.branchContact;
  const contact = location.contact;
  const phoneLink = contact?.branchPhone ? `tel:${contact.branchPhone}` : null;

  return (
    <Layout>
      <Seo
        title={`Contact ${location.branch}`}
        description={richTextToPlainText(location.blurb) || `Contact information for the Youth Employment Program ${location.branch} location.`}
      />
      <YepHead />
      <main className='mx-0 sm:mx-10 md:mx-20 lg:mx-24 2xl:mx-52'>
        <section className="container my-16 md:my-24 mx-auto md:px-6">
          <h1 className="text-2xl font-semibold tracking-wider">Contact our {location.branch} Location</h1>
          <div className="grid gap-10 mt-8 sm:grid-cols-5">
            <div className="sm:col-span-3 max-w-prose text-salmon-dark-g1">
              {location.blurb && (
                <TinaMarkdown
                  content={location.blurb}
                  components={{
                    h1: props => <h1 className="mt-6 mb-2 text-2xl font-semibold" {...props} />,
                    h2: props => <h2 className="mt-6 mb-2 text-xl font-semibold" {...props} />,
                    h3: props => <h3 className="mt-4 mb-2 text-lg font-semibold" {...props} />,
                    p: props => <p className="mt-4 leading-relaxed" {...props} />,
                    ul: props => <ul className="mt-4 pl-5 list-disc space-y-2" {...props} />,
                    ol: props => <ol className="mt-4 pl-5 list-decimal space-y-2" {...props} />,
                    li: props => <li className="leading-relaxed" {...props} />,
                    a: props => <a className="text-salmon-red underline hover:text-salmon-tan" {...props} />,
                  }}
                />
              )}
            </div>
            <div className="sm:col-span-2 sm:pl-6 sm:border-l border-salmon-light-g1/40">
              <h2 className="text-lg font-semibold tracking-wide">Location details</h2>
              <div className="mt-4 text-salmon-dark-g2">
                {contact?.address?.streetAddress && <p>{contact.address.streetAddress}</p>}
                {contact?.address?.secondaryAddress && <p>{contact.address.secondaryAddress}</p>}
                {contact?.address?.city && <p>{contact.address.city}, {contact.address.state} {contact.address.zipCode}</p>}
                {phoneLink && <p className="mt-3">Office: <a className="text-salmon-red hover:text-salmon-tan" href={phoneLink}>{contact.branchPhone}</a></p>}
                <div className="mt-4">
                  <a rel="noopener noreferrer" href="mailto:youthemployment.cpas@gmail.com" title="Email" className="flex items-center justify-center w-10 h-10 rounded-full dark:bg-salmon-green dark:text-salmon-light-g2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <YepFoot />
    </Layout>
  );
}

export const getStaticPaths = async () => {
  const { data } = await client.queries.branchContactConnection();
  const paths = (data.branchContactConnection.edges ?? [])
    .filter(({ node }) => isActiveLocation(node))
    .map(({ node }) => ({ params: { slug: node._sys.filename } }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps = async (ctx) => {
  const { data, query, variables } = await client.queries.branchContact({
    relativePath: ctx.params.slug + ".json",
  });

  if (!isActiveLocation(data.branchContact)) {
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
