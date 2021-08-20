<template>
  <input
      id="pac-input"
      class="controls"
      type="text"
      placeholder="Search Box"
    />
  <div class="map" ref="mapDivRef"></div>
</template>

<script>
import { ref, onBeforeMount, onMounted, onUnmounted, watch } from "vue";
import { useMap } from '@/hooks/app/wizard/step2';
import { useDebounceFn } from '@vueuse/core'
import { waitFor } from '@/hooks/helpers'

var MarkerIcons = {
	'pinmap': 'M0-48c-9.8 0-17.7 7.8-17.7 17.4 0 15.5 17.7 30.6 17.7 30.6s17.7-15.4 17.7-30.6c0-9.6-7.9-17.4-17.7-17.4z',
	'pinsquare': 'M22-48h-44v43h16l6 5 6-5h16z',
	'shield': 'M18.8-31.8c.3-3.4 1.3-6.6 3.2-9.5l-7-6.7c-2.2 1.8-4.8 2.8-7.6 3-2.6.2-5.1-.2-7.5-1.4-2.4 1.1-4.9 1.6-7.5 1.4-2.7-.2-5.1-1.1-7.3-2.7l-7.1 6.7c1.7 2.9 2.7 6 2.9 9.2.1 1.5-.3 3.5-1.3 6.1-.5 1.5-.9 2.7-1.2 3.8-.2 1-.4 1.9-.5 2.5 0 2.8.8 5.3 2.5 7.5 1.3 1.6 3.5 3.4 6.5 5.4 3.3 1.6 5.8 2.6 7.6 3.1.5.2 1 .4 1.5.7l1.5.6c1.2.7 2 1.4 2.4 2.1.5-.8 1.3-1.5 2.4-2.1.7-.3 1.3-.5 1.9-.8.5-.2.9-.4 1.1-.5.4-.1.9-.3 1.5-.6.6-.2 1.3-.5 2.2-.8 1.7-.6 3-1.1 3.8-1.6 2.9-2 5.1-3.8 6.4-5.3 1.7-2.2 2.6-4.8 2.5-7.6-.1-1.3-.7-3.3-1.7-6.1-.9-2.8-1.3-4.9-1.2-6.4z',
	'route': 'M24-28.3c-.2-13.3-7.9-18.5-8.3-18.7l-1.2-.8-1.2.8c-2 1.4-4.1 2-6.1 2-3.4 0-5.8-1.9-5.9-1.9l-1.3-1.1-1.3 1.1c-.1.1-2.5 1.9-5.9 1.9-2.1 0-4.1-.7-6.1-2l-1.2-.8-1.2.8c-.8.6-8 5.9-8.2 18.7-.2 1.1 2.9 22.2 23.9 28.3 22.9-6.7 24.1-26.9 24-28.3z',
	'square': 'M-24-48h48v48h-48z',
	'square_rounded': 'M24-8c0 4.4-3.6 8-8 8h-32c-4.4 0-8-3.6-8-8v-32c0-4.4 3.6-8 8-8h32c4.4 0 8 3.6 8 8v32z',
	'pinf': "M27.648-41.399q0-3.816-2.7-6.516t-6.516-2.7-6.516 2.7-2.7 6.516 2.7 6.516 6.516 2.7 6.516-2.7 2.7-6.516zm9.216 0q0 3.924-1.188 6.444l-13.104 27.864q-.576 1.188-1.71 1.872t-2.43.684-2.43-.684-1.674-1.872l-13.14-27.864q-1.188-2.52-1.188-6.444 0-7.632 5.4-13.032t13.032-5.4 13.032 5.4 5.4 13.032z"
};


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

    onUnmounted(() => {
      console.log('unmounting')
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
          `https://maps.googleapis.com/maps/api/js?key=${key}&callback=initMap&libraries=places`
        );
        googleMapScript.setAttribute("defer", "");
        googleMapScript.setAttribute("async", "");
        document.head.appendChild(googleMapScript);
      } else {
        if (window.initMap) {
          window.initMap();
        }
      }
      
    });

    
    /**
     * this function is called as soon as the map is initialized
     */
    window.initMap = () => {
      const mapStore = useMap();
      var MyMarkers = [];
      const stops = [];
      var paths = [];
      var center = props.center || null;
      
      const infowindow = new google.maps.InfoWindow({
        content: '<p>S</p>',
      });

      setTimeout(() => {
        if((mapStore.$state.markers.length < 1 || !center)) {
          navigator.geolocation.getCurrentPosition(position => {
            center = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            console.log('Map center set via browser location!', center)
            mapStore.$state.map.setCenter(center);
          });
        
        }
      }, 800);

      if (!mapStore.$state.map) {
          mapStore.$state.map = new window.google.maps.Map(mapDivRef.value, {
            mapTypeId: props.mapType || "hybrid",
            zoom: props.zoom || 12,
            disableDefaultUI: props.disableUI || false,
            center: center
          });
      } else {
        console.log('MAP EXISTTTT', mapStore.$state.map)
        mapStore.$state.map = null;
        mapStore.$state.map = new window.google.maps.Map(mapDivRef.value, {
            mapTypeId: props.mapType || "hybrid",
            zoom: props.zoom || 12,
            disableDefaultUI: props.disableUI || false,
            center: center
          });
      }

      var poly = new google.maps.Polyline({strokeColor: '#4986E7' });

      async function loadMarkers(stops, updateBounds) {
          resetMarkers();
          //mapStore.$state.markers = [];
          stops.forEach((stop) => {
            var m = {...{}, ...stop.meta};
            var marker = addMarker(m);
            MyMarkers.push(marker)
          })
          setPaths()
          if (updateBounds) setMapBounds()
      }

      if (mapStore.$state.stops.length > 0 && MyMarkers.length < 1) {
        (async () => {
          loadMarkers(mapStore.$state.stops, true);
        })()
      }

      watch(() => mapStore.$state.stopsRemapped, async (r) => {
        console.log('mapStore state updated', r, mapStore.$state.stops, mapStore.$state.markers)

        if (r === true) {
          console.log('>>>>>---------------', mapStore.$state.stops, mapStore.$state.markers)
          console.log('reload markers');
          loadMarkers(mapStore.$state.stops, false)
          await waitFor(10)
          mapStore.$state.stopsRemapped = false;
        }
        
      });
      watch(() => mapStore.$state.resetMapBounds, async (r) => {
        if (r === true) {
          setMapBounds();
          await waitFor(10)
          mapStore.$state.resetMapBounds = false;
        }
      });  
      function resetMarkers() {
        console.log('MyMarkers[i]', MyMarkers)
        for(var i = 0; i < MyMarkers.length; i++) {
          if (MyMarkers[i] && MyMarkers[i].setMap) MyMarkers[i].setMap(null);
        }
        MyMarkers = [];
      }
      function setPaths() {
        const paths = [];
        poly.setMap(null);
        if (mapStore.$state.stops.length > 1) {
          //const bounds = new google.maps.LatLngBounds()
          for (let m of MyMarkers) {
            //bounds.extend(m.position)
            //console.log('ssssssss', m.position)
            paths.push(m.position)
          }
          //console.log(bounds)
          //if (markers.length > 3) this.$refs.map.fitBounds(bounds)
          poly.setPath(paths);
          poly.setMap(mapStore.$state.map);
        }

      }

      function setMapBounds() {
        const bounds = new google.maps.LatLngBounds()
        for (let m of mapStore.$state.stops) {
          bounds.extend(m.pos)
        }
        //console.log(bounds)
        if (mapStore.$state.map) mapStore.$state.map.fitBounds(bounds)
      }

     
      

      const input = document.getElementById("pac-input");
      const searchBox = new window.google.maps.places.SearchBox(input);

      mapStore.$state.map.controls[window.google.maps.ControlPosition.TOP_LEFT].push(input);
      // Bias the SearchBox results towards current map's viewport.
      mapStore.$state.map.addListener("bounds_changed", () => {
        searchBox.setBounds(mapStore.$state.map.getBounds());
      });
      var smarkers = [];
      searchBox.addListener("places_changed", () => {
        const places = searchBox.getPlaces();
        console.log('places', places)
        if (places.length == 0) {
          return;
        }

        // Clear out the old markers.
        smarkers.forEach((marker) => {
          smarkers.setMap(null);
        });
        smarkers = [];
        // For each place, get the icon, name and location.
        const bounds = new google.maps.LatLngBounds();
        places.forEach((place) => {
          if (!place.geometry || !place.geometry.location) {
            console.log("Returned place contains no geometry");
            return;
          }
          

          if (place.geometry.viewport) {
            // Only geocodes have viewport.
            bounds.union(place.geometry.viewport);
          } else {
            bounds.extend(place.geometry.location);
          }
        });
        mapStore.$state.map.fitBounds(bounds);
        
        
      });

      window.google.maps.event.addListener(mapStore.$state.map, 'click', function(event) {
        console.log('click=============>', mapStore.$state.stops.length)
        placeMarker(event.latLng, mapStore.$state.stops.length);
      });
    
    function handleMarkerDrag(event, marker) {
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`);

        const pos = {lat: event.latLng.lat(), lng: event.latLng.lng()};
        setAddress(marker, pos);
        console.log('>>>> handleMarkerDrag', mapStore.$state.stops)
        setPaths()
        
    }

    function handleMarkerClick(event, marker) {
        console.log(`${event.latLng.lat()}, ${event.latLng.lng()}`, event);
        infowindow.setContent(`<p>${marker.ctr}</p>`)
        infowindow.open({
          anchor: marker,
          map: mapStore.$state.map,
          shouldFocus: false,
        });
        
    }
    var icon = {
        path: MarkerIcons.pinmap,
        fillColor: '#cd4b5b',
        fillOpacity: 1,
        strokeColor: '#000',
        strokeWeight: 3,
        size: new google.maps.Size(21, 30),
        scaledSize: new google.maps.Size(21, 30),
        labelOrigin: new google.maps.Point(0,-30),
        anchor: new google.maps.Point(0,0),
      };
    function addMarker (obj) {
      
      //obj.icon = {...{},...icon};
      obj.map = mapStore.$state.map;
      const marker = new window.google.maps.Marker({...{}, ...obj });
      marker.addListener('drag', (event) => useDebounceFn(handleMarkerDrag(event, marker), 300));
      marker.addListener('dragend', (event) => useDebounceFn(handleMarkerDrag(event, marker), 300));
      marker.addListener('click', (event) => handleMarkerClick(event, marker));
      
      //mapStore.$state.markers.push(marker);
      MyMarkers.push(marker);
      console.log('>>>>>---------------', mapStore.$state.stops, mapStore.$state.markers)
      return marker;
    }

    function setAddress (meta, location) {
      var address;
      var geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({
          'latLng': location
        }, function(results, status) {
          if (status == google.maps.GeocoderStatus.OK) {
            if (results[0]) {
              console.log('address is', results[0].formatted_address);
              address = results[0].formatted_address;
              mapStore.updateStop(meta, {address, position: location});
            }
          }
        });
    }

    function placeMarker(location, idx) {
      console.log('placeMarker', location, idx)
      
      var meta = {
            position: location, 
            draggable: true,
            clickable: true,
            index: idx,
            label: ''+ (idx + 1),
            ctr: idx + 1
            //meta: { position: location, active: true, lat: loc.lat, lng: loc.lng, title: null, clue: null, todos: null, clue_image: null, clue_image_path: null, clue_image_name: null, clue_location: null }

        };
        setAddress(meta, location);
        addMarker(meta);
        var address;
        
        const pos = {lat: location.lat(), lng: location.lng()};
        var stop = {
          meta, title: '', clue: '', challenge: '', pos, address
        };
        mapStore.addStop(stop);
        console.log('>>>> STATE', mapStore.$state)
        setPaths();
    }

    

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