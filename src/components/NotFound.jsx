import PrimaryButton from '../components/PrimaryButton';

function NotFound() {
  return (
    <section className="item-missing">
      <h2>Сторінки не існує або вона ще в розробці</h2>
      <PrimaryButton to="/">На головну</PrimaryButton>
    </section>
  );
}

export default NotFound;