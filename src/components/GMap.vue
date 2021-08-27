<template>
<client-only>
  <input
      id="pac-input"
      class="controls"
      type="text"
      placeholder="Search Box"
      style="display:none"
    />
    <div id="map-suggest" style="background: #ccc; padding:">
      <input type="checkbox" @change="mapLogic.toggleSuggestions()"> show suggestions
    </div>

  <div class="map" ref="mapDivRef"></div>
</client-only>
</template>

<script>
import { ref, onBeforeMount, onMounted, onUnmounted, watch } from "vue";
import { useMap, mapLogic } from '@/hooks/app/wizard/step2';
import { cyoMapLib } from '@/hooks/app/map';

export default {
  name: "GMap",
  props: {
    center: { lat: Number, lng: Number },
    zoom: Number,
    mapType: String,
    disableUI: Boolean
  },
  setup(props) {
    // the google map object
    const mapStore = useMap();
    const map = mapStore.$state.map;

    // the map element in the templste
    const mapDivRef = ref(null);
    var clickListener;

    onUnmounted(() => {
      console.log('unmounting');

      if (window.google.maps.event.addListener && clickListener) {
        window.google.maps.event.removeListener(clickListener);
      }
    });
    // load in the google script
    onMounted(() => {
      
      // key is is the .env file
      const key = import.meta.env.VITE_GOOGLEMAPS_KEY;
      if (!document.getElementById('gmap')) {
        // create the script element to load
        const googleMapScript = document.createElement("SCRIPT");

        googleMapScript.setAttribute('id', 'gmap')
        googleMapScript.setAttribute(
          "src",
          `https://maps.googleapis.com/maps/api/js?key=${key}&callback=initCyoMap&libraries=places`
        );
        googleMapScript.setAttribute("defer", "");
        googleMapScript.setAttribute("async", "");
        document.head.appendChild(googleMapScript);
      } else {
        if (window.initCyoMap) {
          window.initCyoMap(true);
        }
      }
      
    });

    
    window.initCyoMap = async (rerun) => {
      window.$cyoMapLib = cyoMapLib;

      if (!rerun) {

        await cyoMapLib.initMap(mapDivRef.value, props, window.google.maps);
        
      }
    }


    return {
      mapDivRef, mapLogic
    };
  }
};
</script>

<style lang="css" scoped>
.map {
  width: 100%;
  height: 400px;
  background-color: azure;
}
</style>