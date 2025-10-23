import Rodape from './Components/Rodape'
import Hero from './Components/Hero'
import Nav from './Components/Nav'
import Catalogo from './Components/Catalogo'
import Contato from './Components/Contato'
export default function Home() {
  return (
    <main>
      <div>
        <Nav/>
        <Hero/>
        <Catalogo/>
        <Contato/>
        <Rodape/>
      </div>
    </main>
  );
}
