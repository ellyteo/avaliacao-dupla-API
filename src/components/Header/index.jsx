import { Link } from 'react-router-dom'
import './style.css'

function Header() {
    return(
        <>
        
        <header>

<h1>Avaliação em dupla</h1>

<hr />
<Link to='/'>
<button>Home</button>
</Link>
<br />
<br />
<Link to='/toppersonagens'>
<button>Top 3 Personagens</button>
</Link>
<hr />


        </header>
        
        </>
    )
}
export default Header