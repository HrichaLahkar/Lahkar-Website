/* Spring Valley units: one entry per outlet. Both index.html (map + growth timeline)
   and units.html (info cards) read this list, so edit details here only.
   kind: "full"   = bakery + restaurant + dairy, with its own bakery and kitchen
         "retail" = retail outlet, no kitchen; tea and coffee made fresh
   year: year the unit opened (leave "" until known)
   note: a line or two of history for the unit card (optional)
   photo / photos: illustrations for the card; photos can list two, e.g. ["photos/a.webp","photos/b.webp"].
     To size one smaller or larger, write it as {src:"photos/a.webp", size:"small"} or size:"large".
   lat/lon: approximate, only used to place the unit on the map */
window.SV_UNITS = [
  {id:"original",        town:"Tezpur", area:"N C Road", kind:"full", year:"1985", note:"The original Spring Valley. The single-storey bungalow it started in was pulled down and a five-storey building rose in its place, completed in 2008, and the restaurant never closed for a day. Even while slabs were being cast and floors laid, customers kept coming.", address:"N C Road, Mahabhairab, Tezpur, Assam 784001", phone:"03712 220643", hours:"7 am to 9 pm, every day", photo:"photos/sv-nc-road-tea-counter.webp", more:["photos/sv-nc-road-restaurant-store.webp","photos/sv-nc-road-bakery-display.webp","photos/sv-nc-road-cake-display.webp","photos/sv-nc-road-dough-preparation.webp","photos/sv-nc-road-dough-mixer.webp","photos/sv-nc-road-dough-sheeter.webp","photos/sv-nc-road-baked-goods.webp","photos/sv-nc-road-delivery-cycles.webp"], photos:["photos/sv-nc-road-tea-counter.webp"], lat:26.632, lon:92.797},
  {id:"paruwa-chariali", town:"Tezpur", area:"Paruwa Chariali", kind:"full",   year:"2014", note:"Opened near the highway.", address:"", phone:"", hours:"",photo:"photos/sv-paruwa-chariali.webp", photos:["photos/sv-paruwa-chariali.webp","photos/sv-paruwa-chariali-inside.webp"], lat:26.655, lon:92.785},
  {id:"chandmari",       town:"Tezpur", area:"Chandmari",       kind:"retail", year:"2015", note:"Opened in 2015.", address:"", phone:"", hours:"", photo:"", lat:26.630, lon:92.800},
  {id:"dc-office",       town:"Tezpur", area:"D.C. Office",     kind:"retail", year:"", address:"", phone:"", hours:"", photo:"", lat:26.625, lon:92.795},
  {id:"balipara",        town:"Balipara",           area:"", kind:"full", thumb:"photos/sv-balipara-interior.webp", year:"2017", note:"Opened in 2017.", address:"", phone:"", hours:"", photo:"photos/sv-balipara-front.webp", photos:["photos/sv-balipara-front.webp","photos/sv-balipara-interior.webp"], lat:26.82, lon:92.75},
  {id:"rangapara",       town:"Rangapara",          area:"", kind:"full", thumb:"photos/sv-rangapara-inside.webp", year:"2023", note:"Opened in 2023.", address:"", phone:"", hours:"", photo:"photos/sv-rangapara.webp", photos:[{src:"photos/sv-rangapara.webp",size:"small"},{src:"photos/sv-rangapara-inside.webp",size:"large"}], lat:26.83, lon:92.66},
  {id:"jamuguri",        town:"Jamuguri",           area:"", kind:"full", year:"2024", note:"Opened in 2024.", address:"", phone:"", hours:"", photo:"photos/sv-jamuguri.webp", photos:["photos/sv-jamuguri.webp"], lat:26.70, lon:92.99},
  {id:"biswanath",       town:"Biswanath Chariali", area:"", kind:"full", year:"2018", note:"Opened in 2018.", address:"", phone:"", hours:"", photo:"photos/sv-biswanath.webp", lat:26.73, lon:93.15},
  {id:"guwahati",        town:"Guwahati",           area:"", kind:"full", year:"2015", note:"Opened in 2015.", address:"", phone:"", hours:"", photo:"photos/sv-guwahati.webp", photos:["photos/sv-guwahati.webp"], lat:26.14, lon:91.74}
];
