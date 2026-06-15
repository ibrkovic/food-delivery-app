import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const deliveryFee = 2.5;
  const subtotal = getTotalPrice();
  const total = subtotal + deliveryFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      setError('Molimo unesite adresu dostave');
      return;
    }
    if (!phone.trim()) {
      setError('Molimo unesite broj telefona');
      return;
    }
    
    // Pripremi podatke za narudžbu
    const orderData = {
      items: cartItems.map(item => ({
        foodId: item.food.id,
        name: item.food.name,
        price: item.food.price,
        quantity: item.quantity,
        restaurantId: item.restaurantId,
        restaurantName: item.restaurantName
      })),
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      totalAmount: total,
      deliveryAddress: address,
      phone: phone,
      note: note.trim() || null
    };
    
    // Spremi narudžbu
    const orderId = addOrder(orderData);
    
    // Očisti košaricu
    clearCart();
    
    // Preusmjeri na stranicu s potvrdom
    navigate(`/order/${orderId}`);
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Vaša košarica je prazna</h2>
        <button onClick={() => navigate('/')} className={styles.emptyCartButton}>
          Pogledaj restorane
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>✅ Završetak narudžbe</h1>
      
      <div className={styles.orderSummary}>
        <h3>Pregled narudžbe</h3>
        {cartItems.map(item => (
          <div key={item.food.id} className={styles.summaryItem}>
            <span>{item.quantity}x {item.food.name}</span>
            <span>{(item.food.price * item.quantity).toFixed(2)} €</span>
          </div>
        ))}
        <div className={styles.summaryDivider}>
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
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label>Adresa dostave *</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Ulica i kućni broj, grad"
            className={styles.formInput}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Broj telefona *</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="091 123 4567"
            className={styles.formInput}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Napomena (opcionalno)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Bez luka, više umaka, itd."
            rows="3"
            className={styles.textarea}
          />
        </div>
        
        {error && <p className={styles.error}>{error}</p>}
        
        <button 
          type="submit"
          className={styles.submitBtn}
        >
          Završi narudžbu ({total.toFixed(2)} €)
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;