import styles from '../CSS/Contato.module.css'
export default function Contato(){
  return(
    <main>
      <h1>Conheça Nossa Equipe</h1>
      <div className = {styles.contato}>
        <div>
          <h2>Ana Beatriz Costa</h2>
          <h3>Designer</h3>
          <button>anabeatriz.gomes24@nave.org.br</button>
        </div>
        <div>
          <img src="Derick(1).webp" alt="Derick"/>
          <h2>Derick Gabriel</h2>
          <h3>Programador</h3>
          <button>derick.gabriel24@nave.org.br</button>
        </div>
        <div>
          <h2>Clara Menegueli</h2>
          <h3>Designer</h3>
          <button>clara.menegueli24@nave.org.br</button>
        </div>
        <div>
          <img src="Isabela.webp" alt="Isabela"/>
          <h2>Isabela Vidal</h2>
          <h3>Designer</h3>
          <button>isabela.vidal24@nave.org.br</button>
        </div>
      </div>
    </main>
  )
}