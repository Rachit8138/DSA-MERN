import Product from "./Product.jsx"

function Producttab(){
    let option1 = ["fast", "efficient", "good"]
    let option2 = {a:"f", b:"c", c:"ccd"}

    return(<>
    <Product title="laptop " price={1500} feature1 ={option1} feature2 = {option2} />
    
    </>)
}

export default Producttab;