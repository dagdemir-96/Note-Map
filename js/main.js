//!kullanıcıdan konum bilgisi isteyen ve eğer konum paylaşırsa kullanıcı konumuna göre haritayı başlat eğer izin vermzse varsayılan konuma göre başat

import { ui, personIcon } from "./constant.js";
//uiElements export default oalrak tanımlandığı için import ederkn istediğimiz gibi isimlendirebiliriz ve istediğimiz isimde yazabiliriz
import { getNoteIcon, formatDate, getStatus } from "./helpers.js";

// global tanımla
const STATE = {
  map: null,
  layer: null,
  clickedCoords: null,
  notes: JSON.parse(localStorage.getItem("notes") || []),


};

console.log(STATE);
//kullanıcının konumuna göre haritayı güncelle
window.navigator.geolocation.getCurrentPosition(
  (e) => {
    loadMap([e.coords.latitude, e.coords.longitude]);
  },
  (e) => {
    loadMap([41.0082, 28.9784]); // İstanbul koordinatları
  }
);


//leaflet haritası kurulumunu yapan fonksiyon
function loadMap(position) {

  //haritanın kapsam kurulumu

  STATE.map = L.map("map", { zoomControl: false }).setView(position, 10);
  //haritayı ara yüze aktar
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    //attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(STATE.map);


  //kontrolcüyü sağ alta al

  L.control.zoom({ position: "bottomright" }).addTo(STATE.map);

  //harita üzerinde bir layer oluştur
  STATE.layer = L.layerGroup().addTo(STATE.map);

  //Kullanıcının başlangıç modülüne marker ekle
  const marker = L.marker(position, { icon: personIcon }).addTo(STATE.map);

  //marker e popup ekle
  marker.bindPopup("<b>Burdasın</b>").openPopup();

  //olay izleyicisi

  STATE.map.on("click", onMapClick);

  //notları ekran bas
  renderNoteCard(STATE.notes);
  renderMarker(STATE.notes);

}

//haritaya tıklayınca çalışır

function onMapClick(e) {


  //son tıklanan konumu kaydet

  STATE.clickedCoords = [e.latlng.lat, e.latlng.lng];

  //aside alanındaki formu aktif hale getir
  ui.aside.classList.add("add");

  //aside alanındaki başlığı güncelle
  ui.asideTitle.textContent = "Yeni Not";
}

// iptal butonuna tıklanınca aside alanını ekleme modundan çıkar
ui.cancelButton.addEventListener("click", () => {
  ui.aside.classList.remove("add");
  //title eski haline geri getirme
  ui.asideTitle.textContent = "Notlar";
});

//ok a tıklanınca aside alanı aç -kapa
ui.arrow.addEventListener("click", () => {
  ui.aside.classList.toggle("hide");
});

//ekleme formu gönerilince
ui.form.addEventListener("submit", (e) => {
  //sayfa yenilmeyi enlege
  e.preventDefault();

  //formdaki verilere eriş
  const title = e.target[0].value;
  const date = e.target[1].value;
  const status = e.target[2].value;
  //eğer form doldurulmadı ise uyarı ver
  if (!title || !date || !status) {
    return alert("Lütfen formu doldurunuz");

  }
  //kaydedilecek nesneyi oluştur
  const newNote = {
    id: new Date().getTime(),
    title,
    date,
    status,
    coords: STATE.clickedCoords,
  };

  //note dizisine yeni noru ekliyoruz
  STATE.notes.push(newNote);

  //locoleStorage kaydet
  localStorage.setItem("notes", JSON.stringify(STATE.notes));
  // console.log(STATE.notes)
  //console.log(title,date,status,STATE.clickedCoords);
  //ekleem modunu kapama
  ui.aside.classList.remove("add");
  ui.asideTitle.textContent = "Notlar";

  //Notları ekrana bas
  renderMarker(STATE.notes);
  renderNoteCard(STATE.notes);

})

//Notları marker larını ekrana bas
function renderMarker(notes) {

  //haritadaki katmana  daha önce eklenmiş markerları temizle
  STATE.layer.clearLayers();

  //notes dizisindeki her bir not için ekrana bir marker bas
  notes.forEach((note) => {
    //note un ikonunu belirle
    const icon = getNoteIcon(note.status);
    //marker oluştur
    const marker = L.marker(note.coords, { icon }).addTo(STATE.layer);
    //notle ların başlığı popup olarak marker a eklendi
    marker.bindPopup(`<p class="popup">${note.title} <p>`);
  });
}



//Notları kartlarını ekrana bas
function renderNoteCard(notes) {
  //notes dizindeki her enesneyi dönderek bir liste elemanı oluştur
  const notesHtml = notes.map(
    (note) =>
      `<li>
                    <div>
                         <h3>${note.title}</h3>
                         <p>${formatDate(note.date)}</p>
                         <p class="status">${getStatus(note.status)}</p>
                    </div>
                    <div class="icons">
                         <i data-id="${note.id}"id="fly-btn" class="bi bi-airplane"></i>
                         <i data-id="${note.id}" id="trash-btn" class="bi bi-trash"></i>

                    </div>
               </li>`
  ).join(" ");
  //oluştuurlan npte elemanlarını ekrana bas
  ui.noteList.innerHTML = notesHtml;
  //console.log(notesHtml);


  //delete btn lere eriş
  document.querySelectorAll("#trash-btn").forEach((btn) => {

    //butonun bağlı olduğu notun id sine eriş
    const id = +btn.dataset.id;
    //butona tıklama olayını izle
    btn.addEventListener("click", () => deleteNote(id));
  });

  //fly btn lara eriş
    document.querySelectorAll("#fly-btn").forEach((btn) => {

    //butonun bağlı olduğu notun id sine eriş
    const id = +btn.dataset.id;
    //butona tıklama olayını izle
    btn.addEventListener("click", () => flyNote(id));
  });

};
//notu silen  fonksiyon
const deleteNote = (id) => {

if(!confirm("Notu silmek istediğinize emin misiniz?")) return;
//id si bilinin elemanı diziden kaldır
STATE.notes=STATE.notes.filter((note)=> note.id!=id);

//locolestrage i güncelle 
localStorage.setItem("notes",JSON.stringify(STATE.notes));

//arayüzü güncelle
renderMarker(STATE.notes);
renderNoteCard(STATE.notes);
};


//notu haritada gösteren fonksiyon
 const flyNote=(id)=>{
//tıklanan note nun verilerine eriş
const note =STATE.notes.find((note)=> note.id===id);

//haritada göster
STATE.map.flyTo(note.coords, 15);
 };