import { useInventoryContext } from "../context/InventoryContext";

const Dashboard = () => {
  const { products } = useInventoryContext();

  const totalProducts = products.length;

  const totalValue = products.reduce(
    (sum: number, product: any) =>
      sum + product.price * product.quantity,
    0
  );

  const outOfStock = products.filter(
    (product: any) => product.quantity === 0
  ).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Dashboard
      </h1>

      <div className="space-y-2">
        <p>จำนวนสินค้า: {totalProducts}</p>
        <p>มูลค่ารวม: {totalValue}</p>
        <p>สินค้าหมด: {outOfStock}</p>
      </div>
    </div>
  );
};

export default Dashboard;