import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../slices/productSlice'
import postsReducer from '../slices/posts/postsSlice'

const store = configureStore({
  reducer: {
    product: productReducer,
    posts: postsReducer
  }
})

export default store