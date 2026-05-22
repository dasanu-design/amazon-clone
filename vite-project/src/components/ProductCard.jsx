
function ProductCard(props) {
  return (
    <div className="product-card">
      <span className="discount">20% OFF</span>
      <img
        src={props.image}
        alt={props.name}
        width="150"
      />

      <h3>{props.name}</h3>

      <p>{props.price}</p>

      <button

onClick={()=>props.setCart(

[...props.cart,

{
name:props.name,
price:props.price,
quantity:1
}
]
)
}
>
   Add Cart
  
      </button>
  <button on={()=>props.ProductCard({name:props.name,price:props.price})}>

View Details          
      </button>    
    </div>
  );
}

export default ProductCard;