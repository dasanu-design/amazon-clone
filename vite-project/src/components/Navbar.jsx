import logo from "../assets/logo1.png";

function Navbar({

cart,
showCart,
setShowCart,

search,
setSearch

}){

return(

<nav>

<div className="logo-box">

<img

src={logo}

alt="logo"

className="site-logo"

/>

<h2>

Shopping Clone

</h2>

</div>

<input

type="text"

placeholder="Search products"

value={search}

onChange={(e)=>

setSearch(e.target.value)

}

/>

<button

onClick={()=>

setShowCart(!showCart)

}

>

Cart ({cart.length})

</button>

</nav>

);

}

export default Navbar;