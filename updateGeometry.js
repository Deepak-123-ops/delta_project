if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const mongoose = require("mongoose");
const Listing = require("./models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
.then(()=> console.log("DB Connected"))
.catch(err=> console.log(err));

(async () => {
  const listings = await Listing.find({ geometry: { $exists: false } });
  
  for (let listing of listings) {
    if (listing.location) {
      const geoData = await geocodingClient
        .forwardGeocode({
          query: listing.location,
          limit: 1
        })
        .send();
      
      if (geoData.body.features.length > 0) {
        listing.geometry = geoData.body.features[0].geometry;
        await listing.save();
        console.log(`✅ Updated: ${listing.title}`);
      } else {
        console.log(`❌ No geometry found for: ${listing.title}`);
      }
    }
  }
  
  mongoose.connection.close();
})();
