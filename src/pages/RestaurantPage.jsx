import { useParams, useNavigate } from 'react-router-dom';
import { restaurants } from '../data/mockData';
import { useCart } from '../context/CartContext';
import styles from './RestaurantPage.module.css';

const RestaurantPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const restaurant = restaurants.find(r => r.id === id);
  
  if (!restaurant) {
    return <h2 className={styles.notFound}>Restoran nije pronađen</h2>;
  }

  return (
    <div className={styles.container}>
      <button 
        onClick={() => navigate('/')} 
        className={styles.backButton}
      >
        ← Nazad na restorane
      </button>
      
      <div className={styles.restaurantHeader}>
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className={styles.restaurantImage}
        />
        <div className={styles.restaurantInfo}>
          <h1 className={styles.restaurantName}>{restaurant.name}</h1>
          <p className={styles.restaurantDetails}>
            ⭐ {restaurant.rating} | ⏱️ {restaurant.deliveryTime}
          </p>
        </div>
      </div>
      
      <h2 className={styles.menuTitle}>Jelovnik</h2>
      <div className={styles.menuList}>
        {restaurant.menu.map(food => (
          <div key={food.id} className={styles.menuItem}>
            <img 
              src={food.image} 
              alt={food.name} 
              className={styles.menuItemImage}
            />
            <div className={styles.menuItemInfo}>
              <h3 className={styles.menuItemName}>{food.name}</h3>
              <p className={styles.menuItemDescription}>{food.description}</p>
              <p className={styles.menuItemPrice}>{food.price} €</p>
            </div>
            <button 
              onClick={() => addToCart(food, restaurant.id, restaurant.name)}
              className={styles.addToCartBtn}
            >
              Dodaj u košaricu
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantPage;