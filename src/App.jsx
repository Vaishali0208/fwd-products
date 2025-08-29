import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Product Catalog</h1>
      <p>Discover amazing products</p>

      {/* Products List */}
      <div>
        {products.map((product) => (
          <div key={product.id}>
            <img src={product.thumbnail} alt={product.title} width="100" />

            <h2>{product.title}</h2>
            <p>{product.brand || "Unknown Brand"}</p>
            <p>{product.description}</p>
            <p>
              ${product.price} -{product.discountPercentage.toFixed(2)}%
            </p>

            <button onClick={() => setSelectedProduct(product)}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Show Product Details when clicked */}
      {selectedProduct && (
        <div>
          <h2>Product Details</h2>
          <img
            src={selectedProduct.thumbnail}
            alt={selectedProduct.title}
            width="150"
          />
          <h3>{selectedProduct.title}</h3>
          <p><b>Brand:</b> {selectedProduct.brd}</p>
          <p><b>Description:</b> {selectedProduct.description}</p>
          <p><b>Price:</b> ${selectedProduct.price}</p>
          <p>
            <b>Discount:</b> {selectedProduct.discountPercentage.toFixed(2)}%
          </p>
          <p><b>Rating:</b> {selectedProduct.rating}</p>
          <button onClick={() => setSelectedProduct(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;


