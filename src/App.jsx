import './App.css'

// Les sections seront remplacées une par une par leurs composants
function App() {
  return (
    <main>
      <section id="home" className="section container">
        <h1 className="section-title">
          Sersif <span>Abdeljalil</span>
        </h1>
        <a href="#contact" className="btn btn-primary">Me contacter</a>{' '}
        <a href="/CV_Sersif_Abdeljalil.pdf" className="btn btn-outline" download>
          Télécharger CV
        </a>
      </section>
    </main>
  )
}

export default App
