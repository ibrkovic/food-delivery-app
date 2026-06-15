import { restaurants } from '../data/mockData';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

const HomePage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🍕 Restorani</h1>
      <div className={styles.grid}>
        {restaurants.map(restaurant => (
          <Link 
            to={`/restaurant/${restaurant.id}`} 
            key={restaurant.id}
            className={styles.cardLink}
          >
            <div className={styles.card}>
              <img 
                src={restaurant.image} 
                alt={restaurant.name} 
                className={styles.cardImage}
              />
              <h3 className={styles.cardTitle}>{restaurant.name}</h3>
              <div className={styles.cardInfo}>
                ⭐ {restaurant.rating} | ⏱️ {restaurant.deliveryTime}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;