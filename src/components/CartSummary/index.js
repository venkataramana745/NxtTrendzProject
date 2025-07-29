import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const total = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )
      return (
        <div className="cart-summary">
          <h1 className="order-total">Order Total: Rs {total}/-</h1>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
