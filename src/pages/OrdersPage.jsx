import { Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import styles from './OrdersPage.module.css';

const OrdersPage = () => {
  const { getUserOrders } = useOrders();
  const orders = getUserOrders();
  
  if (orders.length === 0) {
    return (
      <div className={styles.emptyOrders}>
        <h2>📦 Nemate još narudžbi</h2>
        <p>Vaše narudžbe će se pojaviti ovdje nakon što nešto naručite.</p>
        <Link to="/">
          <button className={styles.emptyOrdersButton}>
            Pogledaj restorane
          </button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📦 Moje narudžbe</h1>
      <p className={styles.subtitle}>Povijest svih vaših narudžbi:</p>
      
      <div className={styles.ordersList}>
        {[...orders].reverse().map(order => (
          <Link to={`/order/${order.id}`} key={order.id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <div>
                <h3 className={styles.orderTitle}>Narudžba #{order.id}</h3>
                <p className={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString('hr-HR')} u {new Date(order.createdAt).toLocaleTimeString('hr-HR', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <div className={styles.orderAmount}>
                <p className={styles.orderPrice}>{order.totalAmount.toFixed(2)} €</p>
                <p className={styles.orderStatus}>✅ Isporučeno</p>
              </div>
            </div>
            <div className={styles.orderFooter}>
              {order.items.length} artikala | Dostava: {order.deliveryAddress}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;