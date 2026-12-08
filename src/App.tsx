import { site } from './content/texts'
import Header from './page/sections/header/Header'

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:px-5 focus:py-3"
      >
        {site.skipLink}
      </a>
      <Header />
      <main id="main">
        {/* Midlertidig: giver plads til at scrolle og teste headeren. Fjernes i feature/hero. */}
        <div className="h-[200vh]" />
      </main>
    </>
  )
}

export default App