   mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
    container:"map" ,
    style: "mapbox://styles/mapbox/satellite-streets-v12" , //style URL
    center: listing.geometry.coordinates, //starting position [lon , lat ]
    zoom: 9 ,
   });

   const marker = new mapboxgl.Marker({color: "red"})
   .setLngLat(listing.geometry.coordinates) //Listing.geometry.coordinates
   .setPopup(
      new mapboxgl.Popup({ offset: 25 }).setHTML(
         `<h4>${listing.location}</h4><p>Exact Location will be Provided After Booking</p>`
      )
   )
   .addTo(map);