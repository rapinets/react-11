import { createSlice } from '@reduxjs/toolkit'
import { products as initialProducts } from '@/data/products'

const productSlice = createSlice({
  name: 'products',
  initialState: {
    allProducts: initialProducts,
    filterValue: ''
  },
  reducers: {
    addProduct: (state, action) => {
      state.allProducts.push({ id: new Date().getTime(), ...action.payload })
    },
    filterProduct: (state, action) => {
      state.filterValue = action.payload
    }
  }
})

export const { addProduct, filterProduct } = productSlice.actions

export default productSlice.reducer