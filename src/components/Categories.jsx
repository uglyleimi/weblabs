function Categories({ items }) {
  return (
    <section className="categories">
      {items.map((item) => (
        <a href="/" className="category" key={item.id} style={{ background: item.color }}>
          <h3>{item.name}</h3>
          <small>{item.count} товарів</small>
        </a>
      ))}
    </section>
  );
}

export default Categories;
