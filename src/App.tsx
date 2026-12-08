import Container from './page/building-blocks/Container'
import SectionLabel from './page/building-blocks/SectionLabel'

function App() {
  return (
    <main className="py-10">
      <Container>
        <SectionLabel number="01" label="Om mig" />
        <h1 className="mt-6 text-7xl font-extralight uppercase tracking-tight">
          Rodney <span className="gradient-text">Muyanga</span>
        </h1>
        <p className="mt-6 text-ink-soft">IT-konsulent · Datamatiker</p>
        <div className="mt-8 h-0.5 w-24 bg-gradient-brand"></div>
      </Container>

      <section className="mt-10 bg-aubergine py-10">
        <Container>
          <SectionLabel number="02" label="Udvalgt case" tone="dark" />
          <p className="mt-6 text-4xl font-light text-paper">
            Et projekt, der skulle <span className="gradient-text-light">helt i mål.</span>
          </p>
        </Container>
      </section>
    </main>
  )
}

export default App