import { createSelector } from '@reduxjs/toolkit'

export const selectAllProducts = (state) => state.product.allProducts
export const selectFilterValue = (state) => state.product.filterValue

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilterValue],
  (allProducts, filterValue) => {
    const query = filterValue.toLowerCase().trim()

    if (!query) return allProducts

    return allProducts.filter((el) => el.title.toLowerCase().includes(query)
    )
  }
)
