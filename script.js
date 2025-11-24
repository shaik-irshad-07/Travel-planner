// script.js — core logic for Travel Planner (client-side)
// Haversine distance calculation
function toRad(x){return x*Math.PI/180}
function haversine(lat1,lon1,lat2,lon2){
  const R=6371;
  const dLat=toRad(lat2-lat1), dLon=toRad(lon2-lon1);
  const a=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2);
  const c=2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
  return R*c;
}

function formatINR(x){return '₹'+x.toLocaleString('en-IN')}

function findHotels(city){return (typeof HOTELS!=='undefined' && HOTELS[city])?HOTELS[city]:HOTELS['__default__'];}
function getFoodEstimate(country,days){return (typeof FOOD!=='undefined' && FOOD[country])?FOOD[country]*days:FOOD['default']*days;}
function estimateDays(distanceKm,mode){ if(mode==='flight') return 1; return Math.max(1, Math.ceil(distanceKm/500)); }

function createCard(html){const d=document.createElement('div');d.className='card mt';d.innerHTML=html;return d;}

function planTrip(){const from=document.getElementById('from').value.trim(); const to=document.getElementById('to').value.trim(); const mode=document.getElementById('mode')?document.getElementById('mode').value:'road'; const out=document.getElementById('output'); out.innerHTML=''; if(!from||!to){ out.appendChild(createCard('<div class="small">Please enter both origin and destination.</div>')); return; } if(typeof CITIES==='undefined' || !CITIES[from] || !CITIES[to]){ out.appendChild(createCard('<div class="small">Data missing for one or both cities. Try major names (Hyderabad, Delhi, Mumbai, Kolkata).</div>')); return; } const a=CITIES[from], b=CITIES[to]; const dist=Math.round(haversine(a.lat,a.lon,b.lat,b.lon)); const days=estimateDays(dist,mode); const hotels=findHotels(to); const avgHotel=Math.round(hotels.reduce((s,h)=>s+h.price,0)/hotels.length); const food=getFoodEstimate(b.country,days); const total=(avgHotel*days)+food; const hotelList=hotels.map(h=>`<li>${h.name} — ${formatINR(h.price)}/night</li>`).join(''); out.appendChild(createCard(`
  <h3>Trip Summary</h3>
  <p class="small"><b>From:</b> ${from} &nbsp; <b>To:</b> ${to} &nbsp; <b>Mode:</b> ${mode}</p>
  <p><b>Distance:</b> ${dist} km</p>
  <p><b>Estimated Days:</b> ${days}</p>
  <p><b>Avg Hotel (per night):</b> ${formatINR(avgHotel)}</p>
  <p><b>Estimated Food (total):</b> ${formatINR(food)}</p>
  <p><b>Estimated Total Budget:</b> ${formatINR(total)}</p>
`)); out.appendChild(createCard(`<h4>Hotel Suggestions in ${to}</h4><ul class='list'>${hotelList}</ul>`)); // map placeholder
out.appendChild(createCard('<h4>Map (placeholder)</h4><p class="small">Add Mapbox or Google Maps here. See README for integration steps.</p>')); // simple subtle animation
setTimeout(()=>{document.querySelectorAll('.card').forEach((c,i)=>{c.style.transform='translateY(0)';c.style.opacity=1})},60);
}

document.addEventListener('DOMContentLoaded',()=>{
  const planBtn=document.getElementById('plan'); if(planBtn) planBtn.addEventListener('click',planTrip);
  ['from','to'].forEach(id=>{ const el=document.getElementById(id); if(el) el.addEventListener('keydown',e=>{ if(e.key==='Enter') planTrip(); })});
});

/* Live API placeholders
function fetchHotelsFromAPI(city){
  // Use Google Places or similar via a backend
}
*/
