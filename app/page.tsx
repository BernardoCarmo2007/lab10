import MagiaDoJSX from '@/app/MagiaDoJSX/MagiaDoJSX'
import Saudacao from '@/app/Saudacao/Saudacao'
import Contador from '@/app/contador10/contador10'
import Produtos from '@/app/produtos/produtos'
export default function HomePage() {

  return (
    <>
      <h2>LOJA DEISI</h2>
        <section>
                <h2>Contador</h2>
                <div className="bg-blue-300 px-2 py-4 rounded-xl">
                    <p>
                      LOJA 
                    </p>
                    
                    
                </div>
            </section>
    
      <Produtos />
    </>
  )
}
