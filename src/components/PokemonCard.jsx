import { RxHeart, RxHeartFilled } from "react-icons/rx";
import TypeBadge from "./TypeBadge";
import { getTypeColor } from "../store/typeColors";

const PokemonCard = (
    {
        pokemon,
        isFavorite,
        isSelected,
        onSelect,
        onToggleFavorite
    }
)=>{
    const color = getTypeColor(pokemon.types[0]);
    return (
        <div
            className={isSelected ? "pokemon-card selected" : "pokemon-card"}
            style={{"--type-color": color}}
            onClick={()=>onSelect(pokemon.id)}
        >
            <button
                type="button"
                className={isFavorite ? "fav-btn on" : "fav-btn"}
                aria-label="Marcar favorito"
                onClick={(e)=>{
                    e.stopPropagation();
                    onToggleFavorite(pokemon.id);
                }}
            >
                {isFavorite ? <RxHeartFilled size={18}/> : <RxHeart size={18}/>}
            </button>
            <img
                src={`${import.meta.env.BASE_URL}pokemon/${pokemon.id}.webp`}
                alt={pokemon.name}
                loading="lazy"
            />
            <div className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</div>
            <div className="pokemon-name">{pokemon.name}</div>
            <div className="pokemon-types">
                {pokemon.types.map((t)=><TypeBadge key={t} type={t} />)}
            </div>
        </div>
    );
}

export default PokemonCard;