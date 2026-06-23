export const displayMap = () => {
  const map = new nmp_mapboxgl.Map({
    mapType: nmp_mapboxgl.Map.mapTypes.neshanVector,
    container: 'map',
    zoom: 11,
    pitch: 0,
    center: [51.391173, 35.700954],
    minZoom: 2,
    maxZoom: 21,
    trackResize: true,
    mapKey: 'web.390dcd1e7eed4d1392702b21d3861c2f',
    poi: true,
    traffic: true,
    isTouchPlatform: false,
    mapTypeControllerOptions: {
      show: true,
      position: 'bottom-left'
    }
  });
};
