const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");
const mongo_url = "mongodb://127.0.0.1:27017/AIRBNB";
async function main() {
    await mongoose.connect(mongo_url);
}
main().then(() => {
    console.log("connected to DB");
}).catch(err => {
    console.log(err);
});
const initDB =  async()=>{
    await Listing.deleteMany({});
    //EACH DATA GET A OWNER ID
  initdata.data =  initdata.data.map((obj) =>({...obj ,owner:'6a26b6544b73ecbc7e1046fa'}));
    await Listing.insertMany(initdata.data);
    console.log("data initialized");

};
initDB();