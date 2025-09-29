
import links from "@/routes/links";
import { filterProduct } from '@/redux/slices/productSlice'
import { useSelector, useDispatch } from 'react-redux'
import ProductsList from "@/components/products/ProductsList";
import { Link } from "react-router";
import { selectFilteredProducts, selectFilterValue } from "@/redux/slices/productSelector";

function Products() {
  const productsList = useSelector(selectFilteredProducts)
  const filterValue = useSelector(selectFilterValue)
  const dispatch = useDispatch()

  const handleFilter = (e) => {
    dispatch(filterProduct(e.target.value))
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className='after:content-[""] after:block after:w-full after:h-0.5 after:bg-gray-700 after:my-5'>
        <div className='flex gap-x-4 justify-between'>
          <h2 className='text-2xl font-bold'>Products</h2>
          <div className='flex gap-x-2.5'>
            <input className='border rounded border-gray-700 p-1.5 min-w-3xs placeholder:text-gray-500' placeholder='Enter the product name...' value={filterValue} onChange={handleFilter} type="text" />
            <Link className="border-2 rounded p-1.5 border-gray-700 font-bold transition duration-300 hover:border-blue-600" to={links.navigate.productsForm}>Add new product</Link>
          </div>
        </div>
      </div>
      <ProductsList productsList={productsList} />
    </div>

  );
}

export default Products;