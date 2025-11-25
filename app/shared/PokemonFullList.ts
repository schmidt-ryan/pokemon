
export interface PokemonFullList {
    count: number,
    next: string,
    previous: string,
    results: PokemonNames[]
}

export interface PokemonNames {
    name: string,
    url: string
}