import Head from "next/head";
export default function Layout({ children }) {
  return (<>
    <Head>
      <title>Valued Kicks News</title>
      <meta name="description" content="Latest sneaker and streetwear news." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <div className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold">VALUED KICKS NEWS</h1>
        <p className="text-gray-400 mt-2">Sneaker drops. Culture. Heat.</p>
      </header>
      <div className="my-8 text-center">
        <div className="bg-gray-800 p-4 rounded-xl">Ad Space (Google AdSense Ready)</div>
      </div>
      {children}
    </div>
  </>);
}