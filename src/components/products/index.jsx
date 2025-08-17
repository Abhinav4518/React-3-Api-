import { useEffect } from "react";
import ProductItem from "./components/product-item";
import "./style.css";
import { useState } from "react";
const dummyProductData=["Product 1","Product 2","Product 3"];

const initialState=false;
function ProductList({name,city,listofProducts}){
    //const flag=true;
    //const[flag,setFlag]=useState(false);
    const[flag,setFlag]=useState(initialState);
    //function renderTextBlock(getFlag){
     //   return getFlag? (<h4>
     //                           Name is {name} and city is {city}
     //                       </h4>
     //                   ):(
     //                       <h4>
     //                           Hello World 
      //                      </h4>
      //                  )
    //}
    useEffect(()=>{
        console.log("Run only when page loads one time");
    },[]
    )//this will only run on page load one time
    function handleToggleText(){
        setFlag(prevFlag=>!prevFlag);
    }
    return (
        <div>
            <h3 className="title">Ecommerce Project</h3>
            <button onClick={handleToggleText}>Toggle Text</button>
            {/*ProductItem /> */}
            {/*<h4>Name is {name} and city is {city}</h4>*/}
            {
                flag?(
                    <h4>
                        {name} and {city}
                    </h4>
                ):(
                    <h4>
                        Hello
                    </h4>
                )
            }
            <ul>
                
                  { /*dummyProductData.map((item,index)=>(
                        <li key={index}>{item}</li> 
                        {renderTextBlock(flag)}*/}


                    {listofProducts.map((item,index)=>(
                        <ProductItem singleProductItem={item}  key={index} />
                    ))}
                
            </ul>
        </div>
    )
}

export default ProductList