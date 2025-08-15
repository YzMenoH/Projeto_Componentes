import Minecraft from "../assets/Minecraft.png"

function Mine() {
    const jogo = "Minecraft"
    const descricao = "Uma obra prima, estou aguardando o lançamento do 2"
  return (
    <div>
      <h2>{jogo}</h2>
      <img src={Minecraft} alt="Steven o quadrado" width="300" />
      <p>Descrição: {descricao}</p>
    </div>
  );
}

export default Mine