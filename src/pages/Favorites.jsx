import ContentHeader from "../components/ContentHeader";
import PokemonGrid from "../components/PokemonGrid";

const Favorites = ()=>{
    return(
        <>
            <ContentHeader title="Mis Favoritos" />
            <PokemonGrid onlyFavorites={true} />
        </>
    )
}

export default Favorites;