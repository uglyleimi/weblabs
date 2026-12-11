function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card-img" style={{ background: product.color }}>
        {product.image ? (
          <img src={product.image} alt={product.title} />
        ) : (
          <div className="no-photo">чай</div>
        )}
      </div>
      <small>{product.category}</small>
      <h3>{product.title}</h3>
      <div className="card-bottom">
        <b>{product.price} грн</b>
        <button className="btn btn-outline" type="button">Детальніше</button>
      </div>
    </article>
  );
}

export default ProductCard;
