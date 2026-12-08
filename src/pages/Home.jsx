import ContentHeader from "../components/ContentHeader";
import PokemonGrid from "../components/PokemonGrid";

const Home = ()=>{
    return(
        <>
            <ContentHeader title="Todos los Pokémon" />
            <PokemonGrid onlyFavorites={false} />
        </>
    )
}

export default Home;