import Cart from "./components/cart";
import QtyButtons from "./components/qty-button";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./components/ui/card";
import UserCard from "./components/user";
import { PRODUCTS_DATA } from "./lib/mockData";
import { useStore } from "./store/store";

function App() {
  const { addProduct, products: cartProducts } = useStore();

  return (
    <main className="space-y-2 h-screen bg-background max-w-sm mx-auto">
      <div className="flex justify-between items-center">
        <UserCard />
        <Cart />
      </div>
      <h1 className="text-2xl">Products:</h1>
      <div className="space-y-2">
        {PRODUCTS_DATA.map((product) => (
          <Card key={product.id}>
            <CardHeader>{product.title}</CardHeader>
            <CardContent>${product.price}</CardContent>
            <CardFooter>
              {cartProducts.find(({ id }) => id === product.id) ? (
                <QtyButtons productId={product.id} />
              ) : (
                <Button onClick={() => addProduct(product)}>Add to Cart</Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}

export default App;
