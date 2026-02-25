import { useEffect, useState } from 'react'

function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=5')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products)
      })
      .catch(() => {
        console.log('error')
      })
  }, [])

  return (
    <div>
      <h2>Mahsulotlar roʻyxati</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.title} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Products
