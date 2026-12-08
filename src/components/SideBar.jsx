import { NavLink, useMatch } from 'react-router';
import { RxHome, RxHeart } from "react-icons/rx";

const SideBar = ()=>{
    const isHome = useMatch('/');
    const isFav = useMatch('/favoritos');
    return(
        <section className="sidebar">
            <nav>
                <ul>
                    <li>
                        <NavLink to="/" aria-label="Pokédex" className={isHome?"active":null} ><RxHome size={30}/></NavLink>
                    </li>
                    <li>
                        <NavLink to="/favoritos" aria-label="Favoritos" className={isFav?"active":null}><RxHeart size={30}/></NavLink>
                    </li>
                </ul>
            </nav>
        </section>
    )
}

export default SideBar;