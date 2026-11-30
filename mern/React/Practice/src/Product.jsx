function Product({title, price, feature1, feature2}){

    return(<>
    <h1>title of the product is {title}</h1>
    <h4>price: {price}</h4>

    <p>{feature1.map((feature)=>(
        <li key={feature}>{feature}</li>
    ))}</p>
    <h4>{feature2.a}</h4>
    </>)
}

export default Product;