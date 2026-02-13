export default function EditCar({car, setCars, setEdit}){

        async function updateCar(event){

            event.preventDefault();
            console.log("EDIT")
            const brand = event.target.brand.value || car.brand;
            const model = event.target.model.value || car.model;
            const price = event.target.price.value || car.price;
            
            const res = await fetch("/cars", {
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({brand, model, price, id:car.id})
            })
            
            const data = await res.json()
            if(data.error) return console.log(data.error)

            setEdit(prev=>!prev);    
            setCars(prev=>{
                let i = prev.findIndex(c=>c.id == car.id);
                prev[i] = {...car, brand, model, price}
                return [...prev];
            })


        }

        return(
        <div className="create edit"  >
            <h3>Edit Car</h3>
            <form onSubmit={updateCar}  >
                <input type="text" name="brand" defaultValue={car.brand} />
                <input type="text" name="model" defaultValue = {car.model} />
                <input type="text" name="price" defaultValue = {car.price} />
                <input type="submit" value="Save" />
            </form>


        </div>

    )


}