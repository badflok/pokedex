import { useState } from 'react';
import { RxMagnifyingGlass } from "react-icons/rx";
import PokemonCard from "./PokemonCard";
import PokemonDetail from "./PokemonDetail";
import { getPokemons, getFavorites, toggleFavorite, saveToLocalStorage } from '../store';

const PokemonGrid = ({ onlyFavorites })=>{
    const [favorites, setFavorites] = useState(getFavorites());
    const [search, setSearch] = useState("");
    const [selectedId, setSelectedId] = useState(25);

    const allPokemons = getPokemons();
    const visible = allPokemons.filter((p)=>{
        const matchSearch = p.name.includes(search.trim().toLowerCase());
        const matchFav = onlyFavorites ? favorites.includes(p.id) : true;
        return matchSearch && matchFav;
    });
    const selected = allPokemons.find((p)=>p.id === selectedId);

    return(
        <section className="dex-layout">
            <div className="dex-list">
                <section className="pokemon-search">
                    <RxMagnifyingGlass size={20} />
                    <input
                        type="text"
                        name="search"
                        value={search}
                        placeholder="Buscar Pokémon..."
                        aria-label="Buscar Pokémon"
                        onChange={(e)=>{setSearch(e.target.value)}}
                    />
                </section>
                {visible.length === 0 ?
                    <p className="empty-msg">
                        {onlyFavorites ? "Aún no tienes favoritos. ¡Toca el corazón de un Pokémon!" : "No se encontraron Pokémon."}
                    </p>
                    :
                    <section className="pokemon-grid">
                        {visible.map((pokemon)=>(
                            <PokemonCard
                                key={pokemon.id}
                                pokemon={pokemon}
                                isFavorite={favorites.includes(pokemon.id)}
                                isSelected={pokemon.id === selectedId}
                                onSelect={setSelectedId}
                                onToggleFavorite={(id)=>{
                                    toggleFavorite(id);
                                    saveToLocalStorage();
                                    setFavorites(getFavorites());
                                }}
                            />
                        ))}
                    </section>
                }
            </div>
            <PokemonDetail pokemon={selected} />
        </section>
    )
}

export default PokemonGrid;