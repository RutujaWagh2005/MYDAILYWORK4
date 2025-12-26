import { useState } from "react";
import Home from "./Home";
import Cart from "./Cart";
import Login from "./Login";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h1>Simple E-Commerce</h1>

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("cart")}>Cart</button>
      <button onClick={() => setPage("login")}>Login</button>

      <hr />

      {page === "home" && <Home addToCart={addToCart} />}
      {page === "cart" && <Cart cart={cart} />}
      {page === "login" && <Login />}
    </div>
  );
}

export default App;
