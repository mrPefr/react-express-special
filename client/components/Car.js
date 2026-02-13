import EditCar from "./EditCar.js";
// Komponent som är ansvarig för hur en bil ser ut (html) samt ha metoder för delete och senare update
export default function Car({car, setCars}){

    const [edit, setEdit] = React.useState(false);

    async function delCar(){   
        // Skicka deleteRequest till servern
        const res = await fetch("/cars/"+car.id,{
            method:"DELETE"
        });
        if(res.status == 200)
            setCars(prev=> prev.filter(c=>c.id != car.id));
    }
    return(
        <div className = "car" key={car.id} >
            <h3>{car.brand}</h3>
            <h5>{car.model}</h5>
            <p><i>{car.price}</i></p>
            <button onClick={delCar}>Delete Car</button>
            <button onClick={()=>{setEdit(prev=>!prev)}}>Edit Car</button>
              
            {edit ? <EditCar key = {car.id+"_eidt"} car = {car} setCars = {setCars} setEdit={setEdit}></EditCar> : ""}
                
     
        </div>


    )

}
