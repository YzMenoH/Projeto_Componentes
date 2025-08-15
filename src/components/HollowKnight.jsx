import Hollow from "../assets/Hollow.webp"
import AssasC4 from "./Expedition"

function HollowKnight() {
    const jogo = "Hollow Knight"
    const descricao = "Jogo de insetos com umas artes visuais incriveis e uma trilha sonora impecavel"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={Hollow} alt="Inseto" width="300" />
      <p>Descrição: {descricao}</p>
      <AssasC4/>
    </div>
  );
}

export default HollowKnight
