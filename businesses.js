/* Lahkar Group businesses. The business buttons on index.html link to these cards on businesses.html.
   Edit the text here. photo: path to a photo once added, e.g. "photos/flour-mill.jpg".
   since / where / contact: leave "" until known; logos: brand logos shown on the card. */
window.LAHKAR_BUSINESSES = [
  {id:"spring-valley", icon:"bread", name:"Spring Valley", logos:["logos/spring-valley.webp"],
   text:"Bakery, restaurant and dairy under one roof. Every full Spring Valley bakes and cooks on site, from the original building in Tezpur to our units across the north bank and in Guwahati.",
   since:"1985", where:"Tezpur, Balipara, Rangapara, Jamuguri, Biswanath Chariali and Guwahati", contact:"", photo:"",
   link:{href:"units.html", label:"See every Spring Valley unit"}, link2:{href:"oven.html", label:"The story of our oven"}},
  {id:"dairy", icon:"milk", name:"Dairy", logos:[],
   text:"Most of the milk and milk products at Spring Valley come from our own dairy. It grew out of the family herd, lovingly looked after by Apurba Lahkar: in 1978 about 40 cattle gave barely 50 litres a day, so older cows were sold and replaced with high-yielding ones, and production rose to 150–160 litres a day. In December 1982 we began selling milk directly to the public from a milk booth outside what is now the Spring Valley building, and people still queue morning and evening wherever Spring Valley sells fresh milk. The dairy also makes dahi, paneer, cheese and ice cream.",
   since:"1982", where:"Tezpur", contact:"", photo:"photos/dairy-calf.webp", gallery:[{t:"Cheese",x:{t:"Cheese range",p:["photos/cheese-poster-1.webp","photos/cheese-poster-2.webp","photos/cheese-parmesan.webp","photos/cheese-cheddar.webp","photos/cheese-tomme.webp","photos/cheese-cantal.webp","photos/cheese-reblochon.webp"]},p:["photos/dairy-cheese-wedge.webp","photos/dairy-cheese-wheel.webp","photos/dairy-cheese-board.webp","photos/dairy-cheese-fresh-round.webp","photos/dairy-cheese-fresh-bowl.webp"]},{t:"Ice cream",p:[]},{t:"Other dairy products",p:["photos/dairy-milk-curd.webp","photos/dairy-products.webp"]},{t:"Indian sweets",p:["photos/dairy-indian-sweets.webp"]}]},
  {id:"tea-garden", icon:"tea", name:"Hand-rolled tea", logos:[],
   text:"Our small tea garden in Tezpur grows the premium hand-rolled green tea served at Spring Valley.",
   since:"", where:"Tezpur", contact:"", photo:"photos/tea-garden.webp", photos:["photos/tea-garden.webp","photos/hand-rolled-tea.webp"]},
  {id:"retail", icon:"cup", name:"Retail outlets", logos:[],
   text:"Spring Valley outlets at Chandmari and near the D.C. Office in Tezpur, with our bakes and freshly made tea and coffee.",
   since:"", where:"Chandmari and D.C. Office, Tezpur", contact:"", photo:"",
   link:{href:"units.html#chandmari", label:"See the retail outlets"}},
  {id:"flour-mill", icon:"wheat", name:"Wheat milling", logos:["logos/baliram-mark.webp"],
   text:"Lahkar Udyog Pvt. Ltd. is our roller flour mill. It supplies atta, maida and suji wholesale in and around Tezpur, and the flour for every Spring Valley bake. The idea came from our bakery. Maida in Tezpur was poor, so we drove a truck to Guwahati to collect it, and the long waits at a roller flour mill there sparked the plan for one of our own. Preparations began in 1986, the company was incorporated in 1987, and the mill started production in 1989 with a capacity of 60 tonnes a day.",
   since:"1989", where:"Tezpur", contact:"", photo:"photos/flour-mill.webp", photos:["photos/flour-mill.webp","photos/suji-pouch.webp","photos/flour-mill-interior.webp","photos/flour-mill-roller-mills.webp","photos/flour-mill-sifters.webp","photos/flour-mill-packing.webp","photos/flour-mill-stock.webp"]},
  {id:"fruit-ripening", icon:"fruit", name:"Fruit ripening", logos:[],
   text:"Top Fruits is our fruit ripening unit. It ripens Malbhog bananas, Assam's much-loved local variety, carbide-free, for our Spring Valley counters.",
   since:"", where:"", contact:"", photo:"photos/fruit-ripening.webp", photos:["photos/fruit-ripening.webp","photos/dried-bananas-pouch.webp"]},
  {id:"fuel-station", icon:"fuel", name:"Fuel station", logos:[],
   text:"A dealership of Indian Oil Corporation (Assam Oil Division). Work began in 1981; the pump was installed, dismantled and put together again around highway and bridge works, and finally opened in 1987.",
   since:"1987", where:"NH 37A, Lokhra, Majgaon, Tezpur, Assam 784154", hours:"5 am to 11 pm, every day", contact:"", photo:"photos/fuel-station.webp"},
  {id:"speciality-restaurants", icon:"plate", name:"Speciality restaurants", logos:["logos/veggie-foods.webp","logos/burgerzilla.webp"],
   text:"In 1999 we opened the Veggie Foods building in Tezpur's main market, with a different restaurant on each floor. Today it is home to Veggie Foods, serving pure vegetarian South Indian food, on the ground floor, and Chaat House, an open-air fast-food restaurant, on the terrace. BurgerZilla, our burger joint, serves everything from small to mega burgers at several Spring Valley outlets. And at Bhojonalay, in the Spring Valley building on N C Road, we serve Assamese thalis.",
   since:"1999", where:"Tezpur main market, N C Road, and Spring Valley outlets", contact:"", photo:"photos/veggie-foods-building.webp", restaurants:["veggie-foods","burgerzilla","bhojonalay","chaat-house"]}
];

/* Restaurants and brands with their own cards. photos: up to two illustrations. */
window.LAHKAR_PLACES = [
  {id:"bhojonalay", menus:[{t:"Bhojonalay",langs:[{l:"English",p:["menus/bhojonalay-en-1.webp","menus/bhojonalay-en-2.webp"]},{l:"অসমীয়া",p:["menus/bhojonalay-as-1.webp","menus/bhojonalay-as-2.webp"]}]}], name:"Bhojonalay", logos:[], tags:["Assamese","Thali"],
   text:"Our thali restaurant serving Assamese food, in the Spring Valley building on N C Road. Thali is also served at some of our Spring Valley outlets.",
   since:"", where:"N C Road, Tezpur", contact:"", photos:["photos/bhojonalay-hall.webp","photos/bhojonalay-myna.webp","photos/bhojonalay-bird-walls.webp","photos/bhojonalay-shrine.webp"], more:["photos/bhojonalay-thali.webp","photos/bhojonalay-thalis-2.webp"]},
  {id:"veggie-foods", menus:[{t:"South Indian",p:["menus/south-indian-veggie-foods.webp"]}], name:"Veggie Foods", logos:["logos/veggie-foods.webp"], tags:["Pure vegetarian","South Indian"],
   text:"A pure vegetarian South Indian restaurant on the ground floor of the Veggie Foods building, in the heart of Tezpur's main market.",
   since:"1999", where:"Tezpur main market", contact:"", photos:["photos/veggie-foods-building.webp","photos/veggie-foods-night.webp"]},
  {id:"chaat-house", name:"Chaat House", logos:[], tags:["Open air","Fast food"],
   text:"An open-air restaurant on the terrace of the Veggie Foods building, serving chaat and fast food.",
   since:"1999", where:"Veggie Foods building, Tezpur", contact:"", photos:["photos/chaat-house-terrace.webp","photos/chaat-house-momos.webp"]},
  {id:"burgerzilla", menus:[{t:"BurgerZilla",p:["menus/burgerzilla-paruwa-1.webp","menus/burgerzilla-paruwa-2.webp"]}], name:"BurgerZilla", logos:["logos/burgerzilla.webp"], tags:["Burgers"],
   text:"Our burger joint, serving everything from small to mega burgers, found at several Spring Valley outlets. Ask for our secret sauce: Assam's Finest Flavours Ghost Pepper Hot Sauce, made with Assam's own bhut jolokia.",
   since:"", where:"Spring Valley outlets", contact:"", photos:["photos/burgerzilla-burger.webp","photos/burgerzilla-buns.webp","photos/secret-sauce-bottles.webp","photos/secret-sauce-chillies.webp","photos/burgerzilla-poster.webp","photos/burgerzilla-bag.webp"]},
  {id:"top-bakery", name:"Top Bakery", logos:["logos/top-bakery.webp"], tags:["Wholesale","Bread and cakes"],
   text:"A wholesale bread and cake bakery serving Guwahati and its surrounding markets.",
   since:"", where:"Guwahati", contact:"", photos:[]}
];
