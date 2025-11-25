<script setup lang="ts">
    import { ref, onMounted } from 'vue';

    const route = useRoute();
    const newurl = computed(() => `https://pokeapi.co/api/v2/pokemon/${route.params.id}/`);
    
    const profile:Ref = ref<PokemonProfile | null>(null);
    const isLoading:Ref = ref(null);
    const error:Ref = ref(null);
    const dynamicImage:Ref = ref(null);
    const dynamicName:Ref = ref(null);
    const dynamicAudio:Ref = ref(null);
    const audioElement:Ref = ref<HTMLAudioElement | null>(null);
    const audioButton:Ref = ref<HTMLButtonElement | null>(null);
    
    async function fetchProfile(){
        isLoading.value = true;
        error.value = null;
        try{
            const {data, pending, error, refresh} = await useFetch(newurl, { server: true });
            if(typeof data !== 'undefined'){
                const info = data.value as PokemonProfile;
                if(typeof info !== 'undefined' && info !== null){
                    dynamicName.value = info.name.charAt(0).toUpperCase() + info.name.slice(1);
                    //console.log(info);
                    if(info.sprites.other.dream_world.front_default != null){
                        dynamicImage.value = info.sprites.other.dream_world.front_default;
                    }else if(info.sprites.other.home.front_shiny != null){
                        dynamicImage.value = info.sprites.other.home.front_shiny;
                    }else if(info.sprites.back_default != null){
                        dynamicImage.value = info.sprites.back_default;
                    }
                    dynamicAudio.value = info.cries.latest;
                    profile.value = info;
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

    onMounted(() => {
        if(audioElement.value && audioButton.value){
            const audio = audioElement.value;
            const btn = audioButton.value;
            
            btn.addEventListener("click", function(){
                audio.play();
            });
        }
    });
</script>

<template>
    <div class="viewer">
        <audio ref="audioElement" :src="dynamicAudio" />
        <NuxtLink id="back" to="/">
            <img src="/images/back.svg"/>
        </NuxtLink>
        <div class="bigcard"><div class="bigcardinterior">
            <h3 class="bigcardname">{{dynamicName}}</h3>
            <button id="audiobutton" ref="audioButton"></button>
            <div class="bigcardimgbg"><div class="bigcardimgborder">
                <img class="bigimage" :src="dynamicImage" />
            </div></div>
            <div class="stat">
                <h4 class="stattitle">HEIGHT:</h4>
                <span class="stattext">{{ profile.height }}</span>                
            </div>
            <div class="clear"></div>
            <div class="stat">
                <h4 class="stattitle">WEIGHT:</h4>
                <span class="stattext">{{ profile.weight }}</span>
            </div>
            <div class="clear"></div>
            <div class="stat">
                <h4 class="stattitle">ABILITY:</h4>
                <ul class="statul csl" v-if="profile.abilities !== null">
                    <li v-for="pItem in profile.abilities">
                        <span v-if="pItem.ability.name !== null">{{ pItem.ability.name.charAt(0).toUpperCase() }}{{ pItem.ability.name.slice(1) }}</span>
                    </li>
                </ul>
            </div>
            <div class="clear"></div>
            <div class="stat">
                <h4 class="stattitle">STATS:</h4>
                <ul class="statul" v-if="profile.stats !== null">
                    <li v-for="pItem in profile.stats">
                        {{ pItem.stat.name }}: &nbsp;<strong>{{ pItem.base_stat }}</strong>
                    </li>
                </ul>
            </div>
        </div></div> 
    </div>    
</template>

<style scoped>
    .viewer  { position: relative; display: block; width: 100%; min-height: 720px; }
    .bigcard  { position: absolute; animation-duration: 1s; animation-name: slide; animation-iteration-count: 1; display: block; width: 400px; height: 720px; top: 45%; left: 50%; border: 4px solid #454545; transform: translateX(-50%) translateY(-50%); background-image: radial-gradient(ellipse at top left, #fde722, transparent), radial-gradient(ellipse at bottom left, #fec327, transparent), radial-gradient(ellipse at bottom right, #feef16, transparent); border-radius: 15px; box-shadow: 2px 4px 10px rgba(0,0,0,0.5); }
    .bigcardinterior  { display: block; border: 2px solid #bca010; width: calc(100% - 20px); height: calc(100% - 20px); margin: 10px; border-radius: 7px; }
    .bigcardimgbg  { border: 2px solid #232323; height: 50%; width: calc(100% - 30px); background-image: radial-gradient(ellipse at top center, #888888 20%, transparent), linear-gradient(45deg, #343434, #545454); margin-left: 15px; margin-right: 15px; margin-bottom: 10px; }
    .bigcardimgborder  { border: 2px solid #aaaaaa; margin: 4px; display: block; width: calc(100% - 8px); height: calc(100% - 8px); }
    .bigimage  { width: 90%; height: auto; max-height: 90%; margin: 15px 5% 15px 5%; color: rgba(255,255,255,0.5); }
    .bigcardname  { font-size: 34px; margin: 10px 0px 10px 15px; }
    .stat  { font-size: 20px; margin-left: 15px; }
    .stat h4  { color: #232323; display: block; float: left; width: 25%; font-weight: 900; margin: 5px 0px 0px 0px; }
    .stat .stattext  { display: block; float: left; color: #545454; padding-left: 10px; margin: 5px 0px 5px 0px; }
    .stat ul  { display: block; float: left; padding-left: 10px; margin: 5px 0px 5px 0px; list-style-position: inside; }
    .stat ul li  { margin: 0px; padding: 0px 0px; color: #545454; }
    .stat ul.csl  { list-style: none; }
    .stat ul.csl li { display: inline; }
    .stat ul.csl li::after { content: ", "; }
    .stat ul.csl li:last-child::after  { content: ""; }
    .clear { clear: both; }
    #audiobutton  { display: block; width: 40px; height: 40px; cursor: pointer; transition-duration: 0.4s; transition-property: background-color; float: right; border-radius:20px; border: none; background-color: #cd9712; margin: -50px 15px 0px 0px; background-image: url('/images/audio.svg'); background-position: center; background-size: 70% auto; background-repeat: no-repeat; }
    #audiobutton:hover  { background-color: #ad7702; }
    #back  { position: absolute; font-weight: 100; text-align: right; top: 45%; opacity: 0; color: #eeeeee; display: block; width: 50px; height: 50px; transform: translateY(-50%); left: 50%; margin-left: -300px; animation-name: delayback; animation-delay: 1.1s; animation-duration: 0.8s; animation-iteration-count: 1; animation-fill-mode: forwards; }
    #back:hover  { opacity: 0.9; }
    #back img  { width: 100%; height: auto; opacity: 0.5; }
    #back:hover img  { opacity: 0.9; }
    
    @keyframes slide {
        0% { left: 10%; }
        100% { left: 50%; }
    }
    @keyframes delayback {
        0% { opacity: 0; }
        100% { opacity: 0.5; }
    }
</style>