<template>
  <div class="map" ref="mapDivRef"></div>
</template>

<script>
import { ref, onBeforeMount, onMounted, onUnmounted } from "vue";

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
    const map = ref(null);

    // the map element in the templste
    const mapDivRef = ref(null);

    onUnmounted(() => {
      console.log('unmounting')
      document.getElementById('gmap').remove();
      window.initMap = null;
    });
    // load in the google script
    onMounted(() => {
      
      // key is is the .env file
      const key = import.meta.env.VITE_GOOGLEMAPS_KEY;

      // create the script element to load
      const googleMapScript = document.getElementById('gmap') || document.createElement("SCRIPT");

      googleMapScript.setAttribute('id', 'gmap')
      googleMapScript.setAttribute(
        "src",
        `https://maps.googleapis.com/maps/api/js?key=${key}&callback=initMap`
      );
      googleMapScript.setAttribute("defer", "");
      googleMapScript.setAttribute("async", "");
      document.head.appendChild(googleMapScript);
    });

    /**
     * this function is called as soon as the map is initialized
     */
    window.initMap = () => {
      var coordinates = [];
      var markers = [];
      const stops = [];
      var paths = [];
      var center = props.center || null;

      function setPaths() {
        paths = [];
        if (markers.length > 1) {
          //const bounds = new google.maps.LatLngBounds()
          for (let m of markers) {
            //bounds.extend(m.position)
            paths.push(m.position)
          }
          //console.log(bounds)
          //if (markers.length > 3) this.$refs.map.fitBounds(bounds)
          poly.setPath(paths)
        }

      }

      function setMapBounds() {
        if (markers.length > 2) {
            const bounds = new google.maps.LatLngBounds()
            for (let m of markers) {
              bounds.extend(m.position)
            
            }
            console.log(bounds)
            map.value.fitBounds(bounds)
          }
      }

      setTimeout(() => {
        
      if((stops.length < 1 || !center)) {
        navigator.geolocation.getCurrentPosition(position => {
          center = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          console.log('Map center set via browser location!', center)
          map.value.setCenter(center);
        });
      
      }
    }, 1000);

      map.value = new window.google.maps.Map(mapDivRef.value, {
        mapTypeId: props.mapType || "hybrid",
        zoom: props.zoom || 12,
        disableDefaultUI: props.disableUI || false,
        center: center
      });

      window.google.maps.event.addListener(map.value, 'click', function(event) {

      placeMarker(event.latLng);
    });

    function handleMarkerDrag(event, marker) {
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);
        setPaths()
        
    }

    function handleMarkerClick(event, marker) {
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`, event);
        infowindow.setContent(`<p>${marker.index}</p>`)
        infowindow.open({
          anchor: marker,
          map: map.value,
          shouldFocus: false,
        });
        
    }

    function placeMarker(location) {
      console.log(location)
      var idx = markers.length;
        var marker = new window.google.maps.Marker({
            position: location, 
            map: map.value,
            draggable: true,
            clickable: true,
            index: idx,
            label: ''+ (idx + 1)
        });

        coordinates.push({lat: location.lat(), lng: location.lng()})
        marker.addListener('drag', (event) => handleMarkerDrag(event, marker));
        marker.addListener('dragend', (event) => handleMarkerDrag(event, marker));
        marker.addListener('click', (event) => handleMarkerClick(event, marker));

        markers.push(marker);
        setMapBounds();
        setPaths()
        console.log({coordinates})
    }

    const infowindow = new google.maps.InfoWindow({
      content: '<p>S</p>',
    });

    var poly = new google.maps.Polyline({ map: map.value, strokeColor: '#4986E7' });

    };


    

    return {
      mapDivRef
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