const express = require('express');
const app = express();

/* Lyssna på client-script och kör en build */

const fs = require("fs");
const buildClient = require("./build2");

// Build once on server start
buildClient();

// Watch for changes
fs.watch("./client/client.js", (eventType) => {
  if (eventType === "change") {
    console.log("Client file changed. Rebuilding...");
    buildClient();
  }
});




/* End client-script-listener */



const port = process.env.port || 3000;

app.listen(port, () => {
    console.log("Server running on http://localhost:" + port);
});

// Middleware för att hantera json-data i post-requests
app.use(express.json());

app.use(express.static("client"));

// Data
let cars = [
  { id: 1, brand: "Toyota", model: "Corolla", price: 22000 },
  { id: 2, brand: "Honda", model: "Civic", price: 24000 },
  { id: 3, brand: "Ford", model: "Mustang", price: 36000 },
  { id: 4, brand: "Chevrolet", model: "Camaro", price: 38000 },
  { id: 5, brand: "BMW", model: "3 Series", price: 42000 },
  { id: 6, brand: "Mercedes-Benz", model: "C-Class", price: 45000 },
  { id: 7, brand: "Audi", model: "A4", price: 44000 },
  { id: 8, brand: "Tesla", model: "Model 3", price: 41000 },
  { id: 9, brand: "Hyundai", model: "Elantra", price: 21000 },
  { id: 10, brand: "Volkswagen", model: "Golf", price: 23000 }
];

// API-routes
app.get("/cars", (req, res) => {
    res.json(cars);
   
});

/* Update route */
app.put("/cars", (req, res)=>{

    console.log("PUT");
    const id = req.body.id;
    if(!id) return res.json({error:"No_Id"})

    const index = cars.findIndex(c=>c.id == id);

    console.log("Index: ", index);
    cars[index].brand  = req.body.brand || cars[index].brand
    cars[index].model  = req.body.model || cars[index].model
    cars[index].price  = req.body.price || cars[index].price

     console.log(cars);
    res.json(cars[index]);
    
})

app.post("/cars", (req, res)=>{

    // Skicka tillbaka body som test...
    const car = {}
    car.id = "id_"+Date.now();
    car.brand = req.body.brand || "no_brand";
    car.model = req.body.model || "no_model";
    car.price = req.body.price || "no_price";

    cars.push(car);

    res.json(car);
})

app.delete("/cars/:id", (req, res) => {
    let filteredCars = cars.filter(c=>c.id != req.params.id);

    // Om ingen bil tagits bort
    if(filteredCars.length == cars.length)
    {
        return res.status(400).json({error:"hothing deleted"})
    }
    cars = [...filteredCars];
    res.status(200).json({message:"deleted"});
});

