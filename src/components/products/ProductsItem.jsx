import productsImg from '@/assets/img/107produkty.png'

function ProductsItem({ product }) {
  return (
    <li className='border border-gray-600 rounded-lg basis-1/3'>
      <figure className='aspect-square max-h-[300px] overflow-hidden rounded-t-md bg-white'>
        <img className='rounded-t-xl w-full h-full object-cover' src={productsImg} alt="Image products" />
      </figure>
      <div className='p-2.5 flex gap-x-4 justify-between text-xl'>
        <p>
          <span className='font-bold text-gray-500'>Name: </span>
          <span>{product.title}</span>
        </p>
        <p>
          <span className='font-bold text-gray-500'>Price: </span>
          <span>{product.price}</span>
        </p>
      </div>
    </li>
  );
}

export default ProductsItem;