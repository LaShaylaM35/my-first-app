
import './App.css'
import { ProductsCard } from './components/ProductsCard.jsx'

function App() {

  const products = [
    {
      productImage: "galaxy.jpg",
      productName: "Samsung Galaxy S26 Ultra",
      productDescription: "Awesome phone!",
      productPrice: "$1999"
    },
    {
      productImage: "mac5.jpg",
      productName: "MacBook Pro M5",
      productDescription: "Great for developers",
      productPrice: "$2999"
    },
    {
      productImage: "keyboard.jpg",
      productName: "Samsung Smart Keyboard",
      productDescription: "Great for Comfortable typing",
      productPrice: "$199"
    }
  ]
  

  return (
    <>
    <main className='container m-5'>

        <h1>Products</h1>

        <div className='row g-4'>

            {
              products.map((item, )=>(
                <div className='col-12 col-lg-4'>

                  <ProductsCard productName={item.productName} 
                             productDescription={item.productDescription}
                             productPrice={item.productPrice}
                             productImage={item.productImage}
                  />

                </div>
         ))
            }
        
        </div>

      </main>
    </>
  )
}

export default App
