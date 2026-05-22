import "./App.css";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Banner from "./components/Banner";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";
import { useState } from "react";

import phone from "./assets/smartphone.jpg";
import laptop from "./assets/laptop.png";
import headphones from "./assets/headphone.jpg";
import smartwatches from "./assets/smartwatch.png";

function App() {

const [cart, setCart] = useState([]);
const [showCart, setShowCart] = useState(false);
const [showCheckout, setShowCheckout] = useState(false);
const [darkmode, setDarkmode] = useState(false);
const [search, setSearch] = useState("");
const [isLogged, setIsLogged] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [orderPlaced, setOrderPlaced] = useState(false);
const products = [

{
name:"Smartphones",
price:"₹90,000",
image:phone,
},

{
name:"Laptops",
price:"₹55,000",
image:laptop,
},

{
name:"Smartwatches",
price:"₹10,000",
image:smartwatches,
},

{
name:"Headphones",
price:"₹2,500",
image:headphones,
}

];

return(

!isLogged ?

<Login setIsLogged={setIsLogged}/>

:

(
    
    
    <><>

                <div className={`app ${darkmode ? "dark" : ""}`}>

                    <Navbar
                        cart={cart}
                        showCart={showCart}
                        setShowCart={setShowCart}
                        darkmode={darkmode}
                        setDarkmode={setDarkmode}
                        search={search}
                        setSearch={setSearch}
                        setOrderPlaced={setOrderPlaced} />

                    <Banner />

                    <button>Mobiles</button>
                    <button>Laptops</button>
                    <button>Accessories</button>
                    <button>Fashion</button>
                    <button>Home</button>
                    <button>Books</button>
                    <button>Appliance</button>
                    <button>Food & Health</button>
                    <button>Sports</button>
                    <button>Beauty</button>
                    <button>Baby</button>
                    <button>Grocery</button>
                    <button>More</button>

                    <div className="category">

                        <div className="products">

                            {products

                                .filter((item) => item.name
                                    .toLowerCase()
                                    .includes(search.toLowerCase())

                                )

                                .map((item, index) => (

                                    <ProductCard

                                        key={index}

                                        name={item.name}
                                        price={item.price}
                                        image={item.image}
                                        cart={cart}
                                        setCart={setCart} />

                                ))}

                        </div>

                    </div>

                </div>

                {showCart && (

                    <div className="cart-panel">

                        <h2>Shopping Cart</h2>

                        {cart.map((item, index) => (

                            <div key={index} className="cart-item">

                                <p>{item.name}</p>

                                <p>{item.price}</p>

                                <p>Qty : {item.quantity}</p>

                                <button
                                    onClick={() => {

                                        const updated = [...cart];

                                        updated[index].quantity++;

                                        setCart(updated);

                                    } }
                                >

                                    +

                                </button>

                                <button

                                    onClick={() => {

                                        const updated = [...cart];

                                        if (updated[index].quantity > 1) {

                                            updated[index].quantity--;

                                        }

                                        setCart(updated);

                                    } }

                                >

                                    -

                                </button>

                                <button

                                    onClick={() => {

                                        setCart(

                                            cart.filter((_, i) => i !== index

                                            )

                                        );

                                    } }

                                >

                                    Remove

                                </button>

                            </div>

                        ))}

                        <h3>

                            Total : ₹

                            {cart.reduce(

                                (total, item) => total +

                                    parseFloat(

                                        item.price
                                            .replace("₹", "")
                                            .replace(",", "")

                                    )

                                    * item.quantity,

                                0

                            ).toLocaleString("en-IN")}

                        </h3>
                        <button

                            onClick={() => setShowCheckout(true)}

                        >

                            Proceed Checkout

                        </button>

                        <button

                            onClick={() => setDarkmode(!darkmode)}

                        >

                            {darkmode ?

                                "Light Mode"

                                :

                                "Dark Mode"}

                        </button>

                    </div>

                )}
                {showCheckout && (

                    <Checkout

                        cart={cart}

                        total={cart.reduce(

                            (total, item) => total +

                                parseFloat(

                                    item.price
                                        .replace("₹", "")
                                        .replace(",", "")

                                )

                                * item.quantity,

                            0

                        )}

                        setShowCheckout={setShowCheckout}
                        setOrderPlaced={setOrderPlaced}
                        setCart={setCart} />
                )}
                {selectedProduct && (

                    <div className="modal">

                        <div className="modal-content">

                            <img
                                src={selectedProduct.image}
                                width="200" />

                            <h2>

                                {selectedProduct.name}

                            </h2>

                            <p>

                                {selectedProduct.price}

                            </p>

                            <p>

                                Premium Product

                            </p>

                            <button

                                onClick={() => setSelectedProduct(null)}

                            >

                                Close

                            </button>


                        </div>

                    </div>

                )}
                {orderPlaced && (

                    <div className="success">

                        <h1>

                            ✅ Order Placed

                        </h1>

                        <p>

                            Thanks for shopping

                        </p>

                        <button

                            onClick={() => {

                                setOrderPlaced(false);

                            } }

                        >

                            Continue Shopping

                        </button>

                    </div>

                )}

            </><Footer /></>

)

);

}

export default App;