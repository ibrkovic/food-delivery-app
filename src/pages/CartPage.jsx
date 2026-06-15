import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import styles from './CartPage.module.css';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>🛒 Vaša košarica je prazna</h2>
        <Link to="/">
          <button className={styles.emptyCartButton}>
            Pogledaj restorane
          </button>
        </Link>
      </div>
    );
  }

  // Grupiraj stavke po restoranu
  const groupedByRestaurant = cartItems.reduce((groups, item) => {
    const restaurantId = item.restaurantId;
    if (!groups[restaurantId]) {
      groups[restaurantId] = {
        restaurantName: item.restaurantName,
        items: []
      };
    }
    groups[restaurantId].items.push(item);
    return groups;
  }, {});

  const deliveryFee = 2.5;
  const subtotal = getTotalPrice();
  const total = subtotal + deliveryFee;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🛒 Košarica</h1>
      
      {Object.entries(groupedByRestaurant).map(([restaurantId, group]) => (
        <div key={restaurantId} className={styles.restaurantSection}>
          <h3 className={styles.restaurantTitle}>{group.restaurantName}</h3>
          {group.items.map(item => (
            <div key={item.food.id} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <img 
                  src={item.food.image} 
                  alt={item.food.name} 
                  className={styles.itemImage}
                />
                <div>
                  <h4 className={styles.itemName}>{item.food.name}</h4>
                  <p className={styles.itemPrice}>{item.food.price} €</p>
                </div>
              </div>
              
              <div className={styles.quantityControls}>
                <button 
                  onClick={() => updateQuantity(item.food.id, item.restaurantId, item.quantity - 1)}
                  className={styles.quantityBtn}
                >
                  -
                </button>
                <span className={styles.quantityValue}>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.food.id, item.restaurantId, item.quantity + 1)}
                  className={styles.quantityBtn}
                >
                  +
                </button>
                <button 
                  onClick={() => removeFromCart(item.food.id, item.restaurantId)}
                  className={styles.removeBtn}
                >
                  Izbriši
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
      
      <div className={styles.summary}>
        <h3 className={styles.summaryTitle}>Sažetak narudžbe</h3>
        <div className={styles.summaryRow}>
          <span>Međuzbroj:</span>
          <span>{subtotal.toFixed(2)} €</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Dostava:</span>
          <span>{deliveryFee.toFixed(2)} €</span>
        </div>
        <div className={styles.summaryTotal}>
          <span>Ukupno:</span>
          <span>{total.toFixed(2)} €</span>
        </div>
        
        <Link to="/checkout">
          <button className={styles.checkoutBtn}>
            Nastavi na checkout →
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CartPage;