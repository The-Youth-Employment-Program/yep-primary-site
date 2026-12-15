import React from 'react'
// Tailwind source file; Next compiles it through PostCSS so new utility
// classes in components are picked up automatically.
import '../public/style.css'

const App = ({ Component, pageProps }) => {
  return (
    <Component {...pageProps} />
  );
};

export default App;
