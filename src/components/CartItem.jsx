import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ListGroup, Button } from "react-bootstrap";

function CartItem({ item }) {
    const { removeFromCart, decrementQuantityFromCart } = useContext(CartContext);

    return (
        <ListGroup.Item
            className="w-50 py-3 mx-auto d-flex justify-content-between align-items-center"
        >
            <div>
                {item.name} [{item.quantity}]
            </div>
            <div>
                <strong>{item.price * item.quantity}</strong>
                <Button
                    size="sm"
                    className="mx-2"
                    variant="info"
                    onClick={() => decrementQuantityFromCart(item.id)}
                >
                    Decrement
                </Button>
                <Button
                    size="sm"
                    className="mx-2"
                    variant="danger"
                    onClick={() => removeFromCart(item.id)}
                >
                    Remove
                </Button>
            </div>
        </ListGroup.Item>
    );
}

export default CartItem;