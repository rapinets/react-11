import ProductsItem from "./ProductsItem";

function ProductsList({ productsList }) {


  return (
    <>
      <ul className="grid grid-cols-4 gap-4">
        {productsList.map((item) => (
          <ProductsItem key={item.id} product={item} />
        ))}
      </ul>
    </>
  );
}

export default ProductsList;