import { useState } from "react";
import { useInventoryContext } from "../context/InventoryContext";

const Products = () => {
  const {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
  } = useInventoryContext();

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product: any) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    addProduct(name, price, quantity);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Products
      </h1>

      <input
        type="text"
        placeholder="ค้นหา"
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-x-2 mb-4">
        <input
          placeholder="ชื่อสินค้า"
          className="border p-2"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="ราคา"
          className="border p-2"
          onChange={(e) => setPrice(Number(e.target.value))}
        />

        <input
          type="number"
          placeholder="จำนวน"
          className="border p-2"
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2"
        >
          เพิ่มสินค้า
        </button>
      </div>

      <div className="space-y-2">
        {filteredProducts.map((product: any) => (
          <div
            key={product.id}
            className={`p-4 border ${
              product.quantity === 0 ? "bg-red-50" : ""
            }`}
          >
            <p className="font-bold">
              {product.name}
            </p>

            <p>ราคา: {product.price}</p>

            <p>จำนวน: {product.quantity}</p>

            <div className="space-x-2 mt-2">
              <button
                onClick={() =>
                  updateQuantity(product.id, 1)
                }
                className="bg-green-500 text-white px-2"
              >
                +
              </button>

              <button
                onClick={() =>
                  updateQuantity(product.id, -1)
                }
                className="bg-yellow-500 text-white px-2"
              >
                -
              </button>

              <button
                onClick={() =>
                  deleteProduct(product.id)
                }
                className="bg-red-500 text-white px-2"
              >
                ลบ
              </button>
            </div>

            {product.quantity === 0 && (
              <p className="text-red-500">
                สินค้าหมด
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;