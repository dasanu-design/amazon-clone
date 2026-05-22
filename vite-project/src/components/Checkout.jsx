function Checkout({cart,total,setShowCheckout,setOrderPlaced,setCart}) {

return(

<div className="checkout">

<h1>

Checkout

</h1>

<h3>

Order Summary

</h3>

{

cart.map((item,index)=>(

<div key={index}>

<p>

{item.name}

x

{item.quantity}

</p>

</div>

))

}

<h3>

Total : ₹{total}

</h3>

<input

type="text"

placeholder="Enter Address"

/>

<select>

<option>

Cash on Delivery

</option>

<option>

UPI

</option>

<option>

Card

</option>

</select>

<button

onClick={()=>{

setShowCheckout(false);

}}

>

Back

</button>

<button

onClick={()=>{
    if(cart.length===0){
        alert("Cart is empty");
        return;
    }

setOrderPlaced(true);
setShowCheckout(false);
setCart([]);

}}

>

Place Order

</button>

</div>

);

}

export default Checkout;