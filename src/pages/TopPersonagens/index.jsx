import { Link } from 'react-router-dom'
import './style.css'

function TopPersonagens() {
    return (
        <>

            <h1>Top 3 personagens</h1>

            <Link to='/top1'>
                <button>Top 1</button>
            </Link>

            <Link to='/top2'>
                <button>Top 2</button>
            </Link>

            <Link to='/top3'>
                <button>Top 3</button>
            </Link>

        </>
    )
}
export default TopPersonagens