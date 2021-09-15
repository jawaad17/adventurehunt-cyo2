<template>
<client-only>
  <div class="map-section">
  <input
      id="pac-input"
      class="controls"
      type="text"
      placeholder="Search Box"
      style="display:none"
    />
    <div style="position: absolute; left: -1000px;">
        <div id="map-suggest" style="background: #fff; padding: 1em; box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 4px -1px;">
          <span style="color: rgba(220, 61, 61)">Show all existing stops and clues</span>
          <label class="switch"><input type="checkbox" @change="cyoMapLib.toggleSuggestions()" />    <div></div>
          </label>
      
        </div>
    </div>
    

  <div id="mapbox" class="map" ref="mapDivRef"></div>
  </div>

</client-only>
</template>

<script>
import { ref, onBeforeMount, onMounted, onUnmounted, watch } from "vue";
import logic from '@/hooks/app/wizard/step2';
import { cyoMapLib, useCyoMapStore } from '@/hooks/app/map';
import { viewport } from '@/hooks/helpers';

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
      setTimeout(() => {
        console.log('viewport', viewport())
        /*var el = document.getElementById('#mapbox');
        el.style.height = '200px'
        const cyomapstore = useCyoMapStore();
        console.log('mapDivRef', mapDivRef._value)
        if (cyomapstore.$state._height && mapDivRef._value) {
          mapDivRef._value.clientHeight = cyomapstore.$state._height
          alert(cyomapstore.$state._height)
          console.log('mapDivRef', mapDivRef._value)
        }
        */
      }, 3000)
      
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
      cyoMapLib,
      mapDivRef, //mapLogic
    };
  }
};
</script>

<style lang="css">
.map {
  width: 100%;
  height: 400px;
  background-color: azure;
}
.map-info-box {
  min-height: 100px;
  padding-top: 10px;
}
.map-info-box .bottom-action {
  margin-top: 10px;

}
.map-info-box p {
  margin-bottom: 10px;
  font-size: 14px;
}
.map-info-box .btn.mini {
  padding: 4px 8px !important;
  font-size: 12px !important;
  border-radius: 4px !important;
}
.map-info-box .btn.del {
  font-size: 10px !important;
  font-weight: normal !important;
}
.map-info-box p.bottom-action {
  padding-top: 10px;
}

#map-suggest {
  margin: 8px;
  border-radius: 5px;

}
#map-suggest span {
  top: -5px;
  margin-right: 5px;
  display: inline-block;
  position: relative;
  color: rgba(220, 61, 61);
  font-size: 11pt;
}

/** Switch
 -------------------------------------*/

.switch input {
  position: absolute;
  opacity: 0;
}

.switch input {
  position: absolute;
  opacity: 0;
}

/**
 * 1. Adjust this to size
 */

.switch {
  display: inline-block;
  font-size: 20px; /* 1 */
  height: 1em;
  width: 2em;
  background: #c3c3c3;
  border-radius: 1em;
}

.switch div {
  height: 1em;
  width: 1em;
  border-radius: 1em;
  background: #fff;
  box-shadow: 0 0.1em 0.3em rgba(0,0,0,0.3);
  -webkit-transition: all 300ms;
     -moz-transition: all 300ms;
          transition: all 300ms;
}

.switch input:checked + div {
  -webkit-transform: translate3d(100%, 0, 0);
     -moz-transform: translate3d(100%, 0, 0);
          transform: translate3d(100%, 0, 0);
  background: #B90000;
}

</style>