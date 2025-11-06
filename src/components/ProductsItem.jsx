import React from 'react'
import { Card } from "react-bootstrap";

const ProductsItem = ({ title, price, category, description, images, id }) => {
  return (
    <Card className="col-md-3 col-sm-6 mb-4 shadow-sm border-0 rounded text-center" key={title}>
  <img
    src={images[0]}
    className="card-img-top"
    alt={title}
    style={{ height: '200px', objectFit: 'cover' }}
    loading="lazy"
  />
  <div className="card-body">
    <h5 className="card-title text-primary fw-bold">{title}</h5>
    <p className="card-text text-secondary mb-1">💲 Price: {price}$</p>
    <p className="card-text text-muted" style={{ height: '50px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
      {description}
    </p>
    <button className="btn btn-outline-primary btn-sm mt-2 rounded-pill">View Details</button>
  </div>
</Card>

  )
}

export default ProductsItem
