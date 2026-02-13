ReactDOM.createRoot(document.querySelector("#root")).render(<App></App>)
import Header from "./components/Header.js";
import CreateCar from "./components/CreateCar.js";


import Cars from "./components/Cars.js";

function App(){

const [cars, setCars] = React.useState([])

    return (
        <div>
            <Header></Header>
            <h2>React Client</h2>
            <main>
             
                <Cars cars = {cars} setCars = {setCars}></Cars>
                <CreateCar setCars={setCars}></CreateCar>
            </main>
        </div>
    )
}














