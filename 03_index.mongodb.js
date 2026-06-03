// [
//   {
//           "_id": 1,
//          "carNo": "MH14CD5678",
 //         "brand": "Hyundai",
//          "model": "Creta",
 //         "year": 2024,
 //         "fuelType": "Petrol",
  //        "color": "Black"
//   },
//   {
//     "_id": 2,
//          "carNo": "DL01EF9012",
 //         "brand": "Mahindra",
//          "model": "XUV700",
 //         "year": 2025,
 //         "fuelType": "Petrol",
  //        "color": "Black"
//   },
//   {
//     "_id": 3,
//          "carNo": "KA05GH3456",
 //         "brand": "Tata",
//          "model": "Harrier",
 //         "year": 2024,
 //         "fuelType": "Petrol",
  //        "color": "Red"
//   },
//   {
//      "_id": 4,
//          "carNo": "GJ10IJ7890",
 //         "brand": "Maruti Suzuki",
//          "model": "Swift",
 //         "year": 2023,
 //         "fuelType": "Petrol",
  //        "color": "Silver"
//   },
//   {
//      "_id": 5,
//          "carNo": "MH50C5278",
 //         "brand": "Honda",
//          "model": "City",
 //         "year": 2025,
 //         "fuelType": "Petrol",
  //        "color": "white"
//   }
// ]

db.users.createIndex({ brand: 1 });
db.users.getIndexes();

db.users.createIndex({ model: 1, year: -1 });
db.users.getIndexes();

db.users.createIndex({ color: 1 }, { unique: true });
db.users.getIndexes();

db.users.createIndex({ carNo: "text", fuelType: "text" });
db.users.getIndexes();