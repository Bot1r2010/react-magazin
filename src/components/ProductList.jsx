import React from 'react'
import ProductsItem from './ProductsItem';

const ProductList = ({ product }) => {
    console.log(product);
    
  return (
    <div>

      <h1>ProductList</h1>

    <div className='d-flex flex-wrap container products-container py-5'>
  {product.length > 0 ? (
    product.map((item, index) => <ProductsItem key={index} {...item} />)
  ) : (
    <h1>Loading...</h1>
  )}
</div>


    </div>
  )
}

export default ProductList;  

