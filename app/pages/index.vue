<script setup lang="ts">
  import { useFetch } from '#app';
  import { ref, computed } from 'vue';
  
  interface PokemonFullList {
    count: number,
    next: string,
    previous: string,
    results: PokemonNames[]
  }
  interface PokemonNames {
    name: string,
    url: string
  }

  const searchStr = keepSearchQuery();
  
  const { data:renderList, pending, error, refresh } = await useFetch(
    'https://pokeapi.co/api/v2/pokemon/', 
    {
      key: "PokemonList",
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      query: {
        limit: 10000,
        offset: 0,
      },  
      transform: async (response: PokemonFullList) => {
        return response.results;        
      }
    },
  );  
  
  const filterPokemon = computed(() => {
    const query = searchStr.value.toLowerCase().trim();
    if(!renderList.value){
      return [];
    }
    if(!query){
      return renderList.value.slice(0, 60) as PokemonNames[];
    }
    return renderList.value.filter(p => p.name.trim().toLowerCase().startsWith(query));
  });
</script>

<template>
    <div class="mydarkbar">
        <input v-model="searchStr" class="search" placeholder="Search for pokemon"></input>

    </div>
    <p v-if="pending">Loading Pokemon list...</p>

    <p v-else-if="error">Error loading Pokemon data: {{ error.message }}</p>
    
    <div v-else-if="filterPokemon && filterPokemon.length" class="list">
      <div v-for="poke in filterPokemon" :key="poke.name">
        <PokemonCard 
            :urlStr=poke.url
            :nameStr=poke.name 
        />
      </div>
    </div>
</template>


<style>
  .search { width: 350px; height: 36px; margin-top: -5px; margin-left: 10px; font-size: 20px; line-height: 24px; padding: 5px 15px; color: #232323; border-radius: 6px; border: none; box-shadow: inset 2px 2px 6px rgba(0,0,0,0.4); }
  .search::placeholder  { color: #cccccc; }
  .searchbtn { cursor: pointer; margin: 3px 3px 3px 15px; position: relative; top: -3px; width: 40px; height: 40px; transition-duration: 0.3s; transition-property: width height margin; background-color: #f5a506; border: none; background-image: url('/images/search.svg'); background-position: center; background-size: 70% auto; background-repeat: no-repeat; border-radius: 10px; }
  .searchbtn:hover { background-color: #feae11; margin: 0px 0px 0px 12px; width: 46px; height: 46px; }
  .results {  color: #ffffff; }
  .mydarkbar { position: relative; display: flex; align-items: center; background-color: #232323; padding: 15px 5%; }
  .list { display: flex; flex-wrap: wrap; flex-direction: row; width: 100%; padding: 10px 5%; }
</style>