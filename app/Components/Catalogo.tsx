import styles from '../CSS/Catalogo.module.css'
export default function Catalogo(){
  return(
    <main>
      <div className = {styles.catalogo}>
        <h1>Nossos Projetos</h1>
        <div>
          <img src="Releitura.jpg" alt="releitura"/>
          <h2>Releitura de Obra Artística</h2>
          <p>Releitura de uma obra que retrata a favela "Rocinha" do Rio de Janeiro.</p>
          <button>Acessar</button>
        </div>
        <div>
          <img src = "AzerEd.png" alt="azer"/>
          <h2>Editora Azer</h2>
          <p>Manual de marca para uma editora de publicação de ficção, fantasia, distopia, romance e ilustrados de forma acessível e descomplicada.</p>
          <button>Acessar</button>
        </div>
        <div>
          <img src="YukiSym.png" alt="Yuki"/>
          <h2>Yuki's Symphony</h2>
          <p>Jogo para seu desafiar seu ritmo e precisão em três músicas icônicas. Acerte tudo e alcance seu máximo!</p>
          <button>Acessar</button>
        </div>
        <div>
          <img src="Mevi.webp" alt="mevi"/>
          <h2>MeVi</h2>
          <p>Manual de marca para uma marca de Biquínis e Body Splash expressa a verdadeira carioca por meio de cores vibrantes, estampas exclusivas e fragrâncias marcantes.</p>
          <button>Acessar</button>
        </div>
        </div>
    </main>
  )
}