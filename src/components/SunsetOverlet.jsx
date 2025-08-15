import Overdrive from "../assets/Sunset.jpg"
import Mine from "./Minecraft"

function Sunset() {
    const jogo = "Sunset Overdrive"
    const descricao = "Bom jogo para passar o tempo"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={Overdrive} alt="Um cara de moicano e uma arma doida" width="300" />
      <p>Descrição: {descricao}</p>
      <Mine/>
    </div>
  );
}

export default Sunset