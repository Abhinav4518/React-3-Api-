import "./App.css";
import ProductList from "./components/products";
import Users from "./components/users";
// APP->PRODUCT LIST->PRODUCT ITEM
const dummyProductData=["Product 1","Product 2","Product 3"];
function App() {
  return (
    <div>
      <h1>  React Journey</h1>
      {/*<ClassBasedComponent />
      <FunctionalComponent /> */}
      {/*<ProductList listofProducts={dummyProductData} name="Abhinav" city="Delhi" />*/}
      <Users />
    </div>
  )
}

export default App
