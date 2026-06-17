const mongoose = require("mongoose");
const listing = require("../models/listing");
const initdata = require("./data");

main()
  .then(() => initDB())
  .then(() => console.log("Connected to MongoDB and initialized data"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/StayNest");
}

const initDB = async () => {
  await listing.deleteMany({});
  initdata.data = initdata.data.map((obj) => ({
    ...obj,
    owner: "6a3179903db9e3a68fd09d20",
  }));
  await listing.insertMany(initdata.data);
  console.log("Database initialized with sample data");
};

initDB();
