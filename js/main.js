//!kullanıcıdan konum bilgisi isteyen ve eğer konum paylaşırsa kullanıcı konumuna göre haritayı başlat eğer izin vermzse varsayılan konuma göre başat


window.navigator.geolocation.getCurrentPosition(
  (e) => {
    loadMap([e.coords.latitude, e.coords.longitude]);
  },
  (e) => {
    console.log(e);
  }
);


//leaflet haritası kurulumunu yapan fonksiyon
function loadMap(currentPosition){

//haritanın kapsam kurulumu
    var map = L.map('map').setView(currentPosition, 10);
//haritayı ara yüze aktar
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
}


loadMap;

