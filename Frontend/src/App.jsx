import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [category, setCategory] = useState('')
  const [editingId, setEditingId] = useState(null)

  const fetchProducts = () => {
    axios.get('http://localhost:5211/api/product')
      .then((response) => {
        setProducts(response.data)
      })
      .catch((error) => {
        console.error('Error fetching products:', error)
      })
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const resetForm = () => {
    setName('')
    setPrice('')
    setQuantity('')
    setCategory('')
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const productData = {
      name: name,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      category: category
    }

    if (editingId) {
      // UPDATE existing product
      axios.put(`http://localhost:5211/api/product/${editingId}`, {
        id: editingId,
        ...productData
      })
        .then(() => {
          fetchProducts()
          resetForm()
        })
        .catch((error) => {
          console.error('Error updating product:', error)
        })
    } else {
      // CREATE new product
      axios.post('http://localhost:5211/api/product', productData)
        .then(() => {
          fetchProducts()
          resetForm()
        })
        .catch((error) => {
          console.error('Error adding product:', error)
        })
    }
  }

  const handleEdit = (product) => {
    setEditingId(product.id)
    setName(product.name)
    setPrice(product.price)
    setQuantity(product.quantity)
    setCategory(product.category)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      axios.delete(`http://localhost:5211/api/product/${id}`)
        .then(() => {
          fetchProducts()
        })
        .catch((error) => {
          console.error('Error deleting product:', error)
        })
    }
  }

  return (
    <div className="container">
      <h1 className="title">Product CRUD App</h1>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-add">
            {editingId ? 'Update Product' : 'Add Product'}
          </button>
          {editingId && (
            <button type="button" className="btn-cancel" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr className="empty-row">
                <td colSpan="6">No products yet. Add one above!</td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>Rs. {product.price}</td>
                  <td>{product.quantity}</td>
                  <td>{product.category}</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(product)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(product.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App