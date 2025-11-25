
<script setup lang="ts">
  import {ref} from 'vue';

  const props = defineProps({
    nameStr: String,
    urlStr: String,
  });
  
  const profile:Ref = ref<PokemonProfile | null>(null);
  const isLoading:Ref = ref(null);
  const error:Ref = ref(null);
  const dynamicPath:Ref = ref(null);
  const dynamicImage:Ref = ref(null);
  const dynamicName:Ref = ref(null);

  async function fetchProfile(){
    isLoading.value = true;
    error.value = null;
    try{
      if(typeof props.urlStr !== 'undefined'){
        const newurl = computed(() => `${props.urlStr}`);
        const {data, pending, error, refresh} = await useFetch(newurl, { server: true });
        if(typeof data !== 'undefined'){
          const info = data.value as PokemonProfile;
          if(typeof info !== 'undefined' && info !== null){
            dynamicName.value = info.name.charAt(0).toUpperCase() + info.name.slice(1);
            dynamicPath.value = "/profile/" + info.id;
            if(info.sprites.other.dream_world.front_default != null){
              dynamicImage.value = info.sprites.other.dream_world.front_default;
            }else if(info.sprites.other.home.front_shiny != null){
              dynamicImage.value = info.sprites.other.home.front_shiny;
            }else if(info.sprites.back_default != null){
              dynamicImage.value = info.sprites.back_default;
            }
            profile.value = info;
          }
        }        
      }      
    }catch(e){
      error.value = "Could not load image";
      console.log(e);
    }finally{
      isLoading.value = false;
    }
  }
  await fetchProfile();
</script>

<template>
  <div>
    <NuxtLink :to="dynamicPath">
    <div class="card">
      <div class="cardimage">
        <div v-if="isLoading">Loading...</div>
        <div v-else-if="error">{{ error }}</div>
        <img v-else :src="dynamicImage" :alt="'Pokemon'" />
      </div>
      <h3>{{dynamicName}}</h3>
    </div>
    </NuxtLink>
  </div>
</template>

<style>
  .card  { width: 170px; height: 210px; position: relative; margin: 7px 10px; transition-duration: 0.5s; transition-property: margin width; border-radius: 10px; background-color: #ffffff; box-shadow: 2px 2px 8px rgba(0,0,0,0.3); }
  .card h3  { text-align: center; font-size: 22px; line-height: 26px; position: absolute; left: 2%; top: 85%; transform: translateY(-50%); margin: 0px; display: block; width: 96%; color: #232323; }
  .card:hover  { margin: 7px 5px; width: 180px; }
  .card:hover h3 { color: #2464ce; }
  .card:hover .cardimage img  { max-width: 130%; max-height: 130%; }
  .cardimage  { display: block; position: absolute; top: 0%; left: 0%; width: 100%; height: 70%; border-top-left-radius: 10px; border-top-right-radius: 10px; overflow: hidden; background-color: #ececec; }
  .cardimage img { position: absolute; color: rgba(0,0,0,0.2); transition-duration: 0.5s; transition-property: max-width max-height; top: 50%; left: 50%; transform: translateX(-50%) translateY(-50%); display: block; max-width: 80%; max-height: 80%; min-width: 50%; min-height: 50%; }
</style>