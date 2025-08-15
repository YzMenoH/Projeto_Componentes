import Expedition from "../assets/Expedition.jpg"
import Forza from "./ForzaHorizon"

function Expedition33() {
    const jogo = "Expedition 33"
    const descricao = "Goty do ano, muito brabo"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={Expedition} alt="Varios o personagens" width="300" />
      <p>Descrição: {descricao}</p>
      <Forza/>
    </div>
  );
}

export default Expedition33
