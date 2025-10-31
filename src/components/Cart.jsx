import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ListGroup } from "react-bootstrap";
import CartItem from "./CartItem"; 

function Cart() {
    const { cart, totalPrice } = useContext(CartContext);

    return (
        <div className="container my-5">
            <hr />
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
                <div className="alert alert-warning w-50 mx-auto text-center py-3">
                    Your Cart Is Empty
                </div>
            ) : (
                <ListGroup className="mt-5">
                    {cart.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </ListGroup>
            )}

            {cart.length > 0 && (
                <div className="alert alert-dark w-25 mx-auto my-5 text-center py-3 fs-5">
                    Total Price : {totalPrice}
                </div>
            )}
        </div>
    );
}

export default Cart;