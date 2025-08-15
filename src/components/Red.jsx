import Red2 from '../assets/red.avif'
import Witcher from './Witcher'


function RedDead() {
  const jogo = "Red Dead Redemption 2"
  const descricao = "Cowboy criminoso em um tempo do faroeste. Cometeu varios crimes, mas se arrenpendeu"

  return (
      <div className="App">
        <img src={Red2} alt="um rapaz singelo com um chapeu em um fundo vermelho segundo uma arma de fogo" width="300" />
        <h2>{jogo}</h2>
        <p>Descrição: {descricao}</p>
        <Witcher/>
      </div>
  )
}

export default RedDead