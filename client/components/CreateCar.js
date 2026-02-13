export default function CreateCar({setCars}){

    async function saveCar(event){
        event.preventDefault();

        const car = {
            brand:event.target.brand.value,
            model:event.target.model.value,
            price:event.target.price.value
        }
        
        const res = await fetch("/cars",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(car)
        })

        const data = await res.json();
        console.log(data);
        if(data.error) return

        setCars(prev=>[...prev, data])



    }


    return(
        <div className="create" id = "create">
            <h3>Create Car</h3>
            <form onSubmit={saveCar} action="/cars" method="post">
                <input type="text" name="brand" placeholder="Brand" />
                <input type="text" name="model" placeholder="Model" />
                <input type="text" name="price" placeholder="Price" />
                <input type="submit" value="Save" />
            </form>


        </div>

    )

}