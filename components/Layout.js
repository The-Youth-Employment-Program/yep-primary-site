import Head from 'next/head'

export const Layout = (props) => {
  return (
    <>
    <Head>
      <link rel="icon" href="/favicon.ico" />
    </Head>
    <div className='min-h-screen bg-salmon-red'>
      <div className="bg-salmon-light-g2"> {/* bg-slate-100 */}
        <main>{props.children}</main> {/* className='2xl:mx-40' */}
      </div>
    </div>
    </>
  )
}
