import Car from "./Car.js";

// Komponent ansvarig för att skriva ut alla bilar som Car-komponenter
export default function Cars({cars, setCars}){

    

    React.useEffect(()=>{
        getCars();
    },[])


    // Hämta data från servern
    async function getCars(){
        const res = await fetch("/cars");
        const data = await res.json();
        setCars(data);
    }

    return(
         <div>
            <h2>Cars</h2>
            {cars.map(c=>(<Car setCars = {setCars} key = {c.id +"_car"} car = {c}></Car>))}

        </div>
    )

}