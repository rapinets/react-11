import { addProduct } from '@/redux/slices/productSlice'
import { useState } from 'react';
import { useDispatch } from 'react-redux';

function ProductsForm() {
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!title.trim() || !price) return

    const newProduct = { title, price: Number(price) }
    dispatch(addProduct(newProduct))

    setTitle('')
    setPrice('')
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <form action="" className="border rounded border-gray-700 p-3 flex flex-col gap-y-4 w-fit">
        <div className="flex gap-x-4">
          <label className="mr-2">
            <span>Product name: </span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" className="border rounded border-gray-700 placeholder:text-gray-500 p-1.5 min-w-3xs" placeholder="Enter product name..." />
          </label>
          <label>
            <span>Product price: </span>
            <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" className="border rounded border-gray-700 placeholder:text-gray-500 p-1.5" placeholder="0" />
          </label>
        </div>
        <button onClick={handleAdd} className="w-fit" type="submit">Add</button>
      </form>
    </div>
  );
}

export default ProductsForm;