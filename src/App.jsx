import { useState } from "react";
import "./index.css";

const initialProducts = [
  {
    id: 0,
    name: "Baklava",
    count: 1,
  },
  {
    id: 1,
    name: "Cheese",
    count: 5,
  },
  {
    id: 2,
    name: "Spaghetti",
    count: 2,
  },
];

function App() {
  const [products, setProducts] = useState(initialProducts);

  function handleIncreaseClick(productId) {
    setProducts(
      products.map((product) => {
        if (product.id === productId) {
          return {
            ...product,
            count: product.count + 1,
          };
        } else {
          return product;
        }
      })
    );
  }

  function handleDecreaseClick(productId) {
    let delProducts = products.map((product) => {
      if (product.id === productId) {
        return {
          ...product,
          count: product.count - 1,
        };
      } else {
        return product;
      }
    });
    delProducts = delProducts.filter((product) => product.count > 0);
    setProducts(delProducts);
  }

  return (
    <ul className="flex flex-col justify-center items-center m-24">
      {products.map((product) => (
        <li className="m-5 text-2xl text-teal-600" key={product.id}>
          {product.name} (<b className="text-teal-900 ">{product.count}</b>)
          <button
            className="mx-8 bg-teal-300 w-10 h-10 rounded-full cursor-pointer text-black hover:bg-teal-500 "
            onClick={() => {
              handleIncreaseClick(product.id);
            }}
          >
            +
          </button>
          <button
            className="mx-8 bg-red-300 w-10 h-10 rounded-full cursor-pointer text-black hover:bg-red-500 "
            onClick={() => {
              handleDecreaseClick(product.id);
            }}
          >
            –
          </button>
        </li>
      ))}
    </ul>
  );
}

export default App;
