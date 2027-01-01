// =========================================================
// MAIN.JS - builds the food list and map on the Play page.
// It reads the FOOD list from data/food.js.
// On the Work page there is no #food-list, so it does nothing.
// =========================================================

(function () {
  var listEl = document.getElementById('food-list');
  var mapEl = document.getElementById('map');
  if (!listEl || !mapEl || typeof FOOD === 'undefined') return;

  // 1. Sort a copy of the list by score, highest first
  var spots = FOOD.slice().sort(function (a, b) { return b.score - a.score; });

  // 2. Set up the map (OpenStreetMap tiles, free)
  var map = L.map('map').setView([40.7306, -73.99], 11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  var markers = [];

  // 3. For each restaurant: add a row to the list and a pin to the map
  spots.forEach(function (spot, i) {
    var li = document.createElement('li');
    li.className = 'reveal';
    li.style.setProperty('--d', (i * 70) + 'ms');
    li.innerHTML =
      '<span class="rank">' + (i + 1) + '</span>' +
      '<span><span class="food-name"></span><br><span class="food-meta"></span></span>' +
      '<span class="score">' + spot.score.toFixed(1) + '</span>';
    // textContent keeps text safe (it can't be treated as HTML)
    li.querySelector('.food-name').textContent = spot.name;
    li.querySelector('.food-meta').textContent = spot.type + ' · ' + spot.area;
    listEl.appendChild(li);

    var marker = L.marker([spot.lat, spot.lng]).addTo(map);
    marker.bindPopup('<strong>#' + (i + 1) + ' ' + spot.name + '</strong><br>' + spot.type + ' · ' + spot.score.toFixed(1));
    markers.push(marker);

    // 4. Clicking a row zooms to its pin
    li.addEventListener('click', function () {
      map.setView([spot.lat, spot.lng], 15);
      marker.openPopup();
    });
  });

  // Fit the map so every pin is visible
  if (markers.length) {
    map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2));
  }
})();
