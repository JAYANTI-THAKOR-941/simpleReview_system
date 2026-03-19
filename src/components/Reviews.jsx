import { useState } from "react";

const Reviews = ()=>{

    const [products,setProducts] = useState([
        {id:1,name:"Product1",price:249,reviews:[]},
        {id:2,name:"Product2",price:149,reviews:[]},
        {id:3,name:"Product3",price:349,reviews:[]},
        {id:4,name:"Product4",price:49,reviews:[]},
        {id:5,name:"Product5",price:449,reviews:[]},
    ]);

    const [name,setName] = useState("");
    const [message,setMessage] = useState("");
    const [rating,setRating] = useState("");

    const [selected,setSelected] = useState(null);

    const handleSubmit = (e)=>{
        e.preventDefault();

        if(selected){
            const updatedProduct = products.map((p)=>{
                if(p.id == selected){
                     const newReview = {
                        id:Date.now(),
                        name:name,
                        message:message,
                        rating:rating
                     }
                    return{
                        ...p,
                        reviews:[...p.reviews,newReview]
                    }
                }
                return p;
            });

            setProducts(updatedProduct);
            setSelected(null);
            setName("");
            setMessage("");
            setRating("");        
        }
    }

    return(
        <>
            <div className="card-container">
                {
                    products.map((p)=>(
                        <div className="card" key={p.id}>
                            <h3>{p.name}</h3>
                            <p>Price:{p.price}</p>
                            <button onClick={()=>setSelected(p.id)}>Give Review</button>
                        </div>
                    ))
                }
            </div>

            {selected &&<form onSubmit={handleSubmit}>
                <h2>Review Form</h2>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter name" />
                <input type="text" placeholder="Enter message" value={message} onChange={(e)=>setMessage(e.target.value)} />
                <select value={rating} onChange={(e)=>setRating(e.target.value)}>
                    <option value="1">⭐</option>
                    <option value="2">⭐⭐</option>
                    <option value="3">⭐⭐⭐</option>
                    <option value="4">⭐⭐⭐⭐</option>
                    <option value="5">⭐⭐⭐⭐⭐</option>
                </select>
                <button>Submit</button>
            </form>}


            {
                products.map((p)=>(
                    <div className="review-card" key={p.id}>
                        {p.reviews.map((r)=>(
                            <div className="card" key={r.id}>
                                <h3>{r.name}</h3>
                                <h3>{r.message}</h3>
                                <h3>{r.rating}⭐</h3>
                            </div>
                        ))}
                    </div>
                ))
            }
        </>
    )
}

export default Reviews;