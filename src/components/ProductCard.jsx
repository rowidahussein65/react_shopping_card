import { useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { CartContext } from '../context/CartContext';
function ProductCard({product}) {
    const {addToCart} = useContext(CartContext)
    return ( 
        <>
    <Card style={{ width: '21rem' }}>
      <Card.Body>
        <Card.Title className='alert alert-dark p-2 m-2'>{product.name}</Card.Title>
        <Card.Text>
          Product Price : <strong> {product.price} </strong>
        </Card.Text>
        <Button variant="dark" 
        onClick={() => addToCart(product)}
        >+ Add To Cart</Button>
      </Card.Body>
    </Card>
        </>
     );
}

export default ProductCard;