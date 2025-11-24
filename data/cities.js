// data/cities.js — expanded sample dataset (cities, hotels, food)
const CITIES = {
  "Hyderabad":{country:"India",lat:17.3850,lon:78.4867},
  "Delhi":{country:"India",lat:28.7041,lon:77.1025},
  "Mumbai":{country:"India",lat:19.0760,lon:72.8777},
  "Bengaluru":{country:"India",lat:12.9716,lon:77.5946},
  "Chennai":{country:"India",lat:13.0827,lon:80.2707},
  "Kolkata":{country:"India",lat:22.5726,lon:88.3639},
  "Pune":{country:"India",lat:18.5204,lon:73.8567},
  "Jaipur":{country:"India",lat:26.9124,lon:75.7873},
  "Lucknow":{country:"India",lat:26.8467,lon:80.9462},
  "Bhopal":{country:"India",lat:23.2599,lon:77.4126},
  "Patna":{country:"India",lat:25.5941,lon:85.1376},
  "Gandhinagar":{country:"India",lat:23.2156,lon:72.6369},
  "Thiruvananthapuram":{country:"India",lat:8.5241,lon:76.9366},
  "Kochi":{country:"India",lat:9.9312,lon:76.2673},
  "Raipur":{country:"India",lat:21.2514,lon:81.6296},
  "Bhubaneswar":{country:"India",lat:20.2961,lon:85.8245},
  "Indore":{country:"India",lat:22.7196,lon:75.8577},
  "Srinagar":{country:"India",lat:34.0837,lon:74.7973},
  "Shimla":{country:"India",lat:31.1048,lon:77.1734},
  "Guwahati":{country:"India",lat:26.1445,lon:91.7362},
  // world samples
  "New York":{country:"USA",lat:40.7128,lon:-74.0060},
  "London":{country:"UK",lat:51.5074,lon:-0.1278},
  "Paris":{country:"France",lat:48.8566,lon:2.3522},
  "Tokyo":{country:"Japan",lat:35.6762,lon:139.6503},
  "Dubai":{country:"UAE",lat:25.2048,lon:55.2708},
  "Sydney":{country:"Australia",lat:-33.8688,lon:151.2093}
};

const HOTELS = {
  "Hyderabad":[{name:"Hotel Star Residency",price:2500},{name:"Comfort Inn",price:3200},{name:"Budget Stay",price:1200}],
  "Delhi":[{name:"Metro Hotel",price:2800},{name:"Central Inn",price:2200},{name:"Economy Lodge",price:900}],
  "Mumbai":[{name:"Sea View Hotel",price:3500},{name:"City Lodge",price:1800}],
  "Bengaluru":[{name:"Garden Hotel",price:2000},{name:"TechStay",price:1500}],
  "Chennai":[{name:"Beachside Inn",price:1800},{name:"CityComfort",price:1400}],
  "Kolkata":[{name:"River View",price:1700},{name:"Budget Kolkata",price:900}],
  "New York":[{name:"NY Grand",price:12000},{name:"Hostel NY",price:5000}],
  "London":[{name:"London Suites",price:15000},{name:"Budget London",price:8000}],
  "Paris":[{name:"Hotel Paris",price:14000}],
  "Tokyo":[{name:"Tokyo Inn",price:11000}],
  "Dubai":[{name:"Dubai Luxe",price:9000}],
  "__default__":[{name:"Standard Hotel",price:2000}]
};

const FOOD = {"India":600,"USA":3000,"UK":2500,"France":2200,"Japan":2800,"UAE":2000,"Australia":2800,"default":1500};
