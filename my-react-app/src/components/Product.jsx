// import React from "react";
// const Product=(props)=>
// {
//     return(
//         <div>Product: {props.name}</div>
//     )
// }
// export default Product;
import { useParams } from "react-router-dom";

export default function Product() {
  const { id } = useParams();

  return (
    <div>
      <h1>Product Page</h1>
      <p>Product ID: {id}</p>
    </div>
  );
}