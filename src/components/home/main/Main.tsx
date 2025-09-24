import Cards from "../cards/Cards";
import styles from "./Main.module.css";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Product as CardProduct } from "../cards/Cards";

export default function Main() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (active) setProducts(data);
      } catch (err: any) {
        if (active) setError(err?.message || "Failed to load products");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const cardProducts: CardProduct[] = useMemo(() => {
    return products.map((p: any) => ({
      id: p.id,
      name: p.title,
      image: p.image,
      price:
        typeof p.price === "number" ? p.price : Number(p.price) || undefined,
      description: p.description,
    }));
  }, [products]);

  return (
    <div className={styles.main}>
      <div className={styles.main_header}>
        <h1 className={styles.main_title} onClick={() => navigate("/")}>Products</h1>
        <h1 className={styles.main_title} onClick={() => navigate("/cart")}>Cart</h1>
      </div>
      {loading && <p className={styles.loading}>Loading products…</p>}
      {error && !loading && <p role="alert">{error}</p>}
      {!loading && !error && (
        <div className={styles.main_cards}>
          {cardProducts.map((product) => (
            <Cards product={product} key={product.id} />
          ))}
        </div>
      )}
    </div>
  );
}
