var map = L.map('map').setView([44.1, 3.8], 9);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);
function loadLayer(url, color, name){
    fetch(url)
    .then(res => res.json())
    .then(data => {
        L.geoJSON(data, {
            style: {color: color},
            onEachFeature: function(feature, layer){
                if(feature.properties && feature.properties.name){
                    layer.bindPopup(`<b>${feature.properties.name}</b>`);
                }
            }
        }).addTo(map).bindPopup(name);
    });
}
loadLayer('assets/data/coeur.geojson', 'green', 'Cœur');
loadLayer('assets/data/adhesion.geojson', 'blue', 'Adhésion');
loadLayer('assets/data/piemont.geojson', 'orange', 'Piémont');
fetch('assets/data/points_interet.geojson')
.then(res => res.json())
.then(data => {
    L.geoJSON(data, {
        onEachFeature: function(feature, layer){
            if(feature.properties && feature.properties.name){
                layer.bindPopup(`<b>${feature.properties.name}</b><br>${feature.properties.type}`);
            }
        },
        pointToLayer: function(feature, latlng){
            return L.marker(latlng);
        }
    }).addTo(map);
});