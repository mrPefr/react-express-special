(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // client/components/Header.js
  function Header() {
    return /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("nav", null, /* @__PURE__ */ React.createElement("a", { href: "./" }, "HOME"), /* @__PURE__ */ React.createElement("a", { href: "#create" }, "CREATE CAR")));
  }
  var init_Header = __esm({
    "client/components/Header.js"() {
    }
  });

  // client/components/CreateCar.js
  function CreateCar({ setCars }) {
    async function saveCar(event) {
      event.preventDefault();
      const car = {
        brand: event.target.brand.value,
        model: event.target.model.value,
        price: event.target.price.value
      };
      const res = await fetch("/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(car)
      });
      const data = await res.json();
      console.log(data);
      if (data.error) return;
      setCars((prev) => [...prev, data]);
    }
    return /* @__PURE__ */ React.createElement("div", { className: "create", id: "create" }, /* @__PURE__ */ React.createElement("h3", null, "Create Car"), /* @__PURE__ */ React.createElement("form", { onSubmit: saveCar, action: "/cars", method: "post" }, /* @__PURE__ */ React.createElement("input", { type: "text", name: "brand", placeholder: "Brand" }), /* @__PURE__ */ React.createElement("input", { type: "text", name: "model", placeholder: "Model" }), /* @__PURE__ */ React.createElement("input", { type: "text", name: "price", placeholder: "Price" }), /* @__PURE__ */ React.createElement("input", { type: "submit", value: "Save" })));
  }
  var init_CreateCar = __esm({
    "client/components/CreateCar.js"() {
    }
  });

  // client/components/EditCar.js
  function EditCar({ car, setCars, setEdit }) {
    async function updateCar(event) {
      event.preventDefault();
      console.log("EDIT");
      const brand = event.target.brand.value || car.brand;
      const model = event.target.model.value || car.model;
      const price = event.target.price.value || car.price;
      const res = await fetch("/cars", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ brand, model, price, id: car.id })
      });
      const data = await res.json();
      if (data.error) return console.log(data.error);
      setEdit((prev) => !prev);
      setCars((prev) => {
        let i = prev.findIndex((c) => c.id == car.id);
        prev[i] = { ...car, brand, model, price };
        return [...prev];
      });
    }
    return /* @__PURE__ */ React.createElement("div", { className: "create edit" }, /* @__PURE__ */ React.createElement("h3", null, "Edit Car"), /* @__PURE__ */ React.createElement("form", { onSubmit: updateCar }, /* @__PURE__ */ React.createElement("input", { type: "text", name: "brand", defaultValue: car.brand }), /* @__PURE__ */ React.createElement("input", { type: "text", name: "model", defaultValue: car.model }), /* @__PURE__ */ React.createElement("input", { type: "text", name: "price", defaultValue: car.price }), /* @__PURE__ */ React.createElement("input", { type: "submit", value: "Save" })));
  }
  var init_EditCar = __esm({
    "client/components/EditCar.js"() {
    }
  });

  // client/components/Car.js
  function Car({ car, setCars }) {
    const [edit, setEdit] = React.useState(false);
    async function delCar() {
      const res = await fetch("/cars/" + car.id, {
        method: "DELETE"
      });
      if (res.status == 200)
        setCars((prev) => prev.filter((c) => c.id != car.id));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "car", key: car.id }, /* @__PURE__ */ React.createElement("h3", null, car.brand), /* @__PURE__ */ React.createElement("h5", null, car.model), /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement("i", null, car.price)), /* @__PURE__ */ React.createElement("button", { onClick: delCar }, "Delete Car"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setEdit((prev) => !prev);
    } }, "Edit Car"), edit ? /* @__PURE__ */ React.createElement(EditCar, { key: car.id + "_eidt", car, setCars, setEdit }) : "");
  }
  var init_Car = __esm({
    "client/components/Car.js"() {
      init_EditCar();
    }
  });

  // client/components/Cars.js
  function Cars({ cars, setCars }) {
    React.useEffect(() => {
      getCars();
    }, []);
    async function getCars() {
      const res = await fetch("/cars");
      const data = await res.json();
      setCars(data);
    }
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, "Cars"), cars.map((c) => /* @__PURE__ */ React.createElement(Car, { setCars, key: c.id + "_car", car: c })));
  }
  var init_Cars = __esm({
    "client/components/Cars.js"() {
      init_Car();
    }
  });

  // client/client.js
  var require_client = __commonJS({
    "client/client.js"() {
      init_Header();
      init_CreateCar();
      init_Cars();
      ReactDOM.createRoot(document.querySelector("#root")).render(/* @__PURE__ */ React.createElement(App, null));
      function App() {
        const [cars, setCars] = React.useState([]);
        return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Header, null), /* @__PURE__ */ React.createElement("h2", null, "React Client"), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Cars, { cars, setCars }), /* @__PURE__ */ React.createElement(CreateCar, { setCars })));
      }
    }
  });
  require_client();
})();
