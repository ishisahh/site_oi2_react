import styles from '../CSS/Rodape.module.css'
export default function Rodape(){
  return(
    <main>
    <div className = {styles.rodapdiv}>
    <footer className = {styles.rodape}>©2025 Mouse Catchers</footer>
    <footer className = {styles.rodape}>Oficina Integrada 2 - NAVE Rio</footer>
    </div>
    </main>
  )
}