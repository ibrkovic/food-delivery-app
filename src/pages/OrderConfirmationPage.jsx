import { useParams, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import styles from './OrderConfirmationPage.module.css';

const OrderConfirmationPage = () => {
  const { id } = useParams();
  const { getOrderById } = useOrders();
  const order = getOrderById(id);
  
  if (!order) {
    return (
      <div className={styles.notFound}>
        <h2>Narudžba nije pronađena</h2>
        <Link to="/">
          <button className={styles.notFoundButton}>
            Povratak na početnu
          </button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className={styles.container}>
      <div className={styles.emoji}>🎉</div>
      <h1 className={styles.title}>Hvala na narudžbi!</h1>
      <p className={styles.orderInfo}>
        Vaša narudžba <span className={styles.orderId}>#{order.id}</span> je zaprimljena.
      </p>
      
      <div className={styles.detailsCard}>
        <h3>Detalji narudžbe</h3>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Iznos:</span>{' '}
          <span className={styles.detailValue}>{order.totalAmount.toFixed(2)} €</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Adresa dostave:</span>{' '}
          <span className={styles.detailValue}>{order.deliveryAddress}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Telefon:</span>{' '}
          <span className={styles.detailValue}>{order.phone}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Očekivano vrijeme dostave:</span>{' '}
          <span className={styles.detailValue}>35-45 min</span>
        </div>
        {order.note && (
          <div className={styles.noteText}>
            <span className={styles.detailLabel}>Napomena:</span>{' '}
            <span className={styles.detailValue}>{order.note}</span>
          </div>
        )}
      </div>
      
      <div className={styles.buttonGroup}>
        <Link to="/orders">
          <button className={styles.ordersBtn}>
            📦 Moje narudžbe
          </button>
        </Link>
        <Link to="/">
          <button className={styles.continueBtn}>
            🍕 Nastavi kupovati
          </button>
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;