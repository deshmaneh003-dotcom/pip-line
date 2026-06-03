use('ecommerce');

db.produts.insertMany([
    {
        name: "Wireless Mouse",
        price: 799,
        category: "Electronics",
        stock: 150,
        ratings: 5.1,
        tags: ["Mouse", "Laptop", "pendrive"],
        createdAt: new Date()
    },
    {
        name: "Mechanical keyboard",
        price: 12345,
        category: "Electronics",
        stock: 50,
        rating: 4.5,
        tags: ["keyboards", "mechanical"],
        createdAt: new Date()
    },
    {
        name: "laptop",
        price: 70345,
        category: "Electronics",
        stock: 50,
        rating: 4.5,
        tags: ["dell", "mechanical"],
        createdAt: new Date()
    },

])