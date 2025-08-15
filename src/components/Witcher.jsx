import TheWitcher from "../assets/Witcher.png"
import HollowKnight from './HollowKnight'

function Witcher() {
    const jogo = "The Witcher 3"
    const descricao = "Um bruxo mercanario em um mundo de fantasia cheio das magia, louco por dinheiro"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={TheWitcher} alt="Um bruxo veio de cabelo branco e com a pexeira na mççao" width="300" />
      <p>Descrição: {descricao}</p>
      <HollowKnight/>
    </div>
  );
}

export default Witcher
