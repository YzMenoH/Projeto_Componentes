import './App.css'
import joinha from './assets/emoji-joinha.jpeg'
import RedDead from './components/Red'

function App() {

  return (
      <div className="App">
        <h1>Meus Jogos Favoritos</h1>
        <img src={joinha} alt="boneco fazendfo sinal de ok com as mãos" width="300" />
        <h3>Confira abaixo aqui mesmo!!</h3>
        <RedDead/>
      </div>
  )
}

export default App