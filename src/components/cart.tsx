import { CircleX, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useStore } from "@/store/store";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import QtyButtons from "./qty-button";

const Cart = () => {
  const { reset, products, removeProduct, total, address } = useStore();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary" size={"icon"}>
          <ShoppingCart />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="overflow-y-scroll space-y-2 w-96">
        <div className="flex gap-2 items-center text-lg">
          <h1>Cart:</h1>
          <Button onClick={reset} variant={"destructive"} size={"icon"}>
            <CircleX />
          </Button>
        </div>

        <div className="space-y-2">
          {products.map((product) => (
            <Card key={product.id} className="flex flex-col">
              <CardHeader className="flex items-center gap-2">
                <CardTitle>{product.title}</CardTitle>
                <Button
                  onClick={() => removeProduct(product.id)}
                  size={"icon"}
                  variant={"destructive"}
                >
                  <Trash2 />
                </Button>
              </CardHeader>
              <CardContent>${product.price}</CardContent>
              <CardFooter>
                <QtyButtons productId={product.id} />
              </CardFooter>
            </Card>
          ))}
        </div>

        <p>Total: ${total}</p>
        <p>Address: {address}</p>
      </PopoverContent>
    </Popover>
  );
};

export default Cart;
