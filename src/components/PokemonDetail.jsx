import TypeBadge from "./TypeBadge";
import { getTypeColor } from "../store/typeColors";

const statLabels = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defensa",
    speed: "Velocidad"
};

const PokemonDetail = ({pokemon})=>{
    if (!pokemon) {
        return (
            <aside className="pokemon-detail empty">
                <p>Selecciona un Pokémon para ver sus datos</p>
            </aside>
        );
    }
    const color = getTypeColor(pokemon.types[0]);
    return(
        <aside className="pokemon-detail" style={{"--type-color": color}}>
            <div className="detail-screen">
                <img
                    src={`${import.meta.env.BASE_URL}pokemon/${pokemon.id}.webp`}
                    alt={pokemon.name}
                />
            </div>
            <div className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</div>
            <h3>{pokemon.name}</h3>
            <div className="pokemon-types">
                {pokemon.types.map((t)=><TypeBadge key={t} type={t} />)}
            </div>
            <div className="measures">
                <div><strong>{pokemon.height} m</strong><span>Altura</span></div>
                <div><strong>{pokemon.weight} kg</strong><span>Peso</span></div>
            </div>
            <ul className="stats">
                {Object.entries(pokemon.stats).map(([key, value])=>(
                    <li key={key}>
                        <span className="stat-name">{statLabels[key]}</span>
                        <span className="stat-value">{value}</span>
                        <span className="stat-bar">
                            <span style={{width: `${Math.min(100, (value / 150) * 100)}%`}}></span>
                        </span>
                    </li>
                ))}
            </ul>
        </aside>
    )
}

export default PokemonDetail;