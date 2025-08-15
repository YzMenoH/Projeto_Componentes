import Forza from "../assets/Forza.jpg"
import Sunset from "./SunsetOverlet"

function ForzaHorizon() {
    const jogo = "Forza Horizon 5"
    const descricao = "Muito bom para relaxar, um otimo simulador"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={Forza} alt="Carro Vermelho" width="300" />
      <p>Descrição: {descricao}</p>
        <Sunset/>
    </div>
  );
}

export default ForzaHorizon