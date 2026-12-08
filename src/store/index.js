import pokemons from './pokemons';

let pokedexData = {
    favorites: [],
    lastSync: null
}

const LOCALSTORAGEKEY = "pokedexdata";

function saveToLocalStorage(){
    pokedexData.lastSync = (new Date()).toISOString();
    window.localStorage.setItem(
        LOCALSTORAGEKEY,
        JSON.stringify(pokedexData)
    );
}

function loadFromLocalStorage(){
    const tmp = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (tmp) {
        pokedexData = JSON.parse(tmp);
    }
}

function getPokemons() {
    return [...pokemons];
}

function getFavorites() {
    return [...pokedexData.favorites];
}

function toggleFavorite(id) {
    const exists = pokedexData.favorites.includes(id);
    if (exists) {
        pokedexData.favorites = pokedexData.favorites.filter(fav => fav !== id);
    } else {
        pokedexData.favorites.push(id);
    }
}

export {
    saveToLocalStorage,
    loadFromLocalStorage,
    getPokemons,
    getFavorites,
    toggleFavorite
}