
// ======================================================
// 1. INITIALIZE LEAFLET MAP
// ======================================================

var map = L.map('map');

// OpenStreetMap basemap
var osm = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(map);


// ======================================================
// 2. LOAD MARGALLA HILLS GEOJSON BOUNDARY
// ======================================================

fetch('data/Margalla_Park_Boundary.geojson')

    .then(function(response) {
        if (!response.ok) {
            throw new Error('Boundary GeoJSON could not be loaded.');
        }

        return response.json();
    })

    .then(function(boundaryData) {

        // Display park boundary
        var boundaryLayer = L.geoJSON(boundaryData, {
            style: {
                color: '#ffff00',
                weight: 3,
                fillOpacity: 0
            }
        }).addTo(map);

        // Get geographic extent from boundary
        var imageBounds = boundaryLayer.getBounds();

        // Zoom map to Margalla Hills
        map.fitBounds(imageBounds);


        // ==================================================
        // 3. LOAD PNG VEGETATION IMAGES
        // ==================================================

        var allVegetation = L.imageOverlay(
            'data/all_VEG.png',
            imageBounds
        );

        var forestCover = L.imageOverlay(
            'data/forest.png',
            imageBounds
        ).addTo(map);

        var nonVegetation = L.imageOverlay(
            'data/non_VEG.png',
            imageBounds
        );


        // ==================================================
        // 4. LAYER CONTROL
        // ==================================================

        var baseMaps = {
            "OpenStreetMap": osm
        };

        var overlayMaps = {
            "All Vegetation (NDVI >= 0.20)": allVegetation,
            "Forest / Dense Vegetation (NDVI >= 0.50)": forestCover,
            "Non-Vegetation (NDVI < 0.20)": nonVegetation,
            "Park Boundary": boundaryLayer
        };

        L.control.layers(
            baseMaps,
            overlayMaps,
            {
                collapsed: false
            }
        ).addTo(map);

    })

    .catch(function(error) {
        console.error('Map loading error:', error);
        alert('Unable to load the park boundary. Check the GeoJSON filename and data folder.');
    });
