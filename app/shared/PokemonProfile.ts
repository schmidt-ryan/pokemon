
export interface PokemonProfile {
    abilities: any,
    base_experience: number,
    cries: any,
    forms: any,
    game_indices: any,
    height: number,
    held_items: any,
    id: number,
    is_default: boolean,
    location_area_encounters: string,
    moves: any,
    name: string,
    order: number,
    past_abilities: any,
    past_types: any,
    species: any,
    sprites: PokemonProfileSprites,
    stats: any,
    types: any,
    weight: number
}

export interface PokemonProfileSprites {
    back_default: string,
    back_female: string,
    back_shiny: string,
    back_shiny_female: string,
    front_default: string,
    front_female: string,
    front_shiny: string,
    front_shiny_female: string,
    other: PokemonProfileSpritesOther,
    versions: any
}

export interface PokemonProfileSpritesOther {
    dream_world: PokemonProfileSpritesOtherList,
    home: PokemonProfileSpritesOtherList,
    officialartwork: PokemonProfileSpritesOtherList,
    showdown: PokemonProfileSpritesOtherList
}

export interface PokemonProfileSpritesOtherList {
    front_default: string,
    front_female: string,
    front_shiny: string,
    front_shiny_female: string
}


