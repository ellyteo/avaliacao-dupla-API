import { useEffect, useState } from 'react'
import './style.css'
import Card from '../../components/Card'
import { getCharacters } from '../../api/futurama'

function Home() {

    const [carregando, setCarregando] = useState(true)
    const [personagens, setPersonagens] = useState([])

    useEffect(() => {
        async function carregar() {
            const dados = await getCharacters()
            setPersonagens(dados)
            setCarregando(false)
        }

        carregar()
    }, [])

    if (carregando) {
        return (
            <> CARREGANDO ... </>
        )
    }

    return (
        <div className='home page'>

            <h3 className='titulo-lista'>Personagens - Futurama</h3>

            <div className='lista-personagens'>
                {personagens.map((personagem) => (
                    <Card personagem={personagem} />
                ))}
            </div>
        </div>
    )

}
export default Home