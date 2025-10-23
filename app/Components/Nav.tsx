import styles from '../CSS/Nav.module.css'
export default function Nav(){
  return(
    <main>
      <div>
        <header className ={styles.navbar}>
          <dl>
            <dt><img className={styles.navImg} src='logobrancacaçarato.png'alt='logoNav'/></dt>
            <dt><a href = '#projetos'>Nossos Projetos</a></dt>
            <dt><a href = '#equipe'>Equipe</a></dt>
            <dt><a href = '#contatos'>Contatos</a></dt>
            <dt><a href = '#suporte'>Suporte</a></dt>
          </dl>
        </header>
      </div>
    </main>
  )
}