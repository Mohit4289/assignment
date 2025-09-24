import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Cards.module.css'

export type Product = {
  id: string | number
  name: string
  image: string
  price?: number
  description?: string
}

type CardProps = {
  product: Product
}

const Cards: React.FC<CardProps> = ({ product}) => {
  const navigate = useNavigate();

  const goToDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className={styles.card}>
      <div className={styles.card_img}>
        <img src={product.image} alt={product.name} className={styles.card__image} />
      </div>
      <div className={styles.card_body}>
        <h3 className={styles.card_title}>{product.name}</h3>
        {typeof product.price === 'number' && (
          <div className={styles.card_price}>{product.price.toFixed(2)}</div>
        )}
      </div>
      <div className={styles.card_footer}>
        <button className={styles.card_btn } onClick={goToDetails}>
          Details
        </button>
      </div>
    </div>
  )
}

export default Cards