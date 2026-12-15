import Link from "next/link";
import { Layout } from "../../components/Layout";
import { Seo } from "../../components/Seo";
import { useTina } from "tinacms/dist/react";
import { client } from "../../tina/__generated__/client";
import { YepHead } from "../../components/YepHead";
import { YepFoot } from "../../components/YepFoot";
import { activeLocationEdges } from "../../lib/locations";

export default function LocationList(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });
  const locationList = activeLocationEdges(data.branchContactConnection);

  return (
    <Layout>
      <Seo title="Contact Us" description="Find the Youth Employment Program location nearest you or get in touch with our team." />
      <YepHead />
      <main className='mx-0 sm:mx-10 md:mx-20 lg:mx-24 2xl:mx-52'>
        <div className="mt-24 max-w-3xl">
          <h1 className="text-2xl font-semibold tracking-wider">Contact a Youth Employment Program Location</h1>
          <p className="mt-4 text-salmon-dark-g2">
            Reach out to the location nearest you, or contact us online for general questions about
            our programs, partnerships, and opportunities.
          </p>
        </div>

        {locationList.length === 0 && (
          <p className="my-24 text-salmon-dark-g2">No locations are currently listed. Please contact us online.</p>
        )}

        <section className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {locationList.map((location) => (
            <div className="flex flex-col rounded-lg p-6 shadow-md" key={location.node.id}>
              <Link href={`/contacts/${location.node._sys.filename}`} className="text-xl font-medium tracking-wider">
                {location.node.branch} {location.node.contact?.address?.state} Office
              </Link>
              <div className="mt-3 text-salmon-dark-g2">
                {location.node.contact?.address?.streetAddress && <p className="my-1">{location.node.contact.address.streetAddress}</p>}
                {location.node.contact?.address?.secondaryAddress && <p className="my-1">{location.node.contact.address.secondaryAddress}</p>}
                {location.node.contact?.address?.city && <p className="my-1">{location.node.contact.address.city}, {location.node.contact.address.state} {location.node.contact.address.zipCode}</p>}
                {location.node.contact?.branchPhone && <p className="my-1"><a href={`tel:${location.node.contact.branchPhone}`}>{location.node.contact.branchPhone}</a></p>}
              </div>
              <Link href={`/contacts/${location.node._sys.filename}`} className="flex self-start mt-4 uppercase tracking-wide font-medium text-lg text-salmon-red hover:text-salmon-tan">More
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="ml-2 w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          ))}
        </section>
      </main>
      <YepFoot />
    </Layout>
  );
}

export const getStaticProps = async () => {
  const { data, query, variables } = await client.queries.branchContactConnection();

  return {
    props: {
      data,
      query,
      variables,
    },
  };
};
