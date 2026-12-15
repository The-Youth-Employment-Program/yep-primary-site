import { useCallback, useState } from 'react'
import { Layout } from "../../components/Layout";
import { Seo } from "../../components/Seo";
import { richTextToPlainText } from "../../lib/rich-text";
import { useTina } from "tinacms/dist/react";
import { client } from "../../tina/__generated__/client";
import { YepHead } from '../../components/YepHead';
import { YepFoot } from '../../components/YepFoot';


export default function TeamMember(props) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const hasImage = Boolean(data.team.image);
  const [isOpen, toggleIsOpen] = useToggle(hasImage);

  return (
    <Layout>
      <Seo
        title={data.team.name}
        description={data.team.position || data.team.partnerType || richTextToPlainText(data.team.blurb)}
        image={data.team.image}
        type="profile"
      />
      <YepHead />
      <main className='mx-0 sm:mx-10 md:mx-20 lg:mx-24 2xl:mx-52'>
      <div className="flex flex-col max-w-md p-6 shadow-lg rounded-lg text-salmon-red">
          <button
            type="button"
            onClick={hasImage ? toggleIsOpen : undefined}
            disabled={!hasImage}
            aria-expanded={hasImage ? !isOpen : undefined}
            aria-label={hasImage ? (isOpen ? `Show biography for ${data.team.name}` : `Show photo of ${data.team.name}`) : undefined}
            className="block w-full h-64 sm:h-96 text-left disabled:cursor-default"
          >
            { hasImage && isOpen && <img src={data.team.image} alt={data.team.name} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-lg dark:bg-gray-500 aspect-square" />}
            { (!hasImage || !isOpen) && <span className="block h-full overflow-hidden select-none">{data.team.blurb || "No biography available."}</span>}
          </button>
          <div>
              <h2 className="text-xl font-semibold">{data.team.name}</h2>
              <span className="block pb-2 text-sm text-salmon-green">{ data.team.position }{ data.team.qualifier }{ data.team.partnerType }</span>
          </div>
      </div>
      </main>
      <YepFoot />
    </Layout>
  );
}

export function useToggle(initialValue = true) {
  const [value,setValue] = useState(initialValue);
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);
  return [value,toggle];
}

export const getStaticPaths = async () => {
  const { data } = await client.queries.teamConnection();
  const paths = data.teamConnection.edges.map((x) => {
    return { params: { slug: x.node._sys.filename } };
  });

  return {
    paths,
    fallback: false,
  };
};

// This is an example of a static page. 
// This can be switched to a dynamic server side rendered page by using getServerSideProps
export const getStaticProps = async ({ params }) => {
  const { data, query, variables } = await client.queries.team({
    relativePath: `${params.slug}.json`,
  });

  return {
    props: {
      data,
      query,
      variables,
    },
  };
};
