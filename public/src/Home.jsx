import products from "./products";

function Home({ addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      {products.map(p => (
        <div key={p.id}>
          <p>{p.name} - ₹{p.price}</p>
          <button onClick={() => addToCart(p)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
