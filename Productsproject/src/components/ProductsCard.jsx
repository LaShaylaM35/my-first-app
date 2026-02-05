import React from 'react'

export const ProductsCard = ({productName, productDescription, productPrice, productImage}) => {
    return (
        <>
            <div className="card" style={{width: "18rem"}}>
                <img src={productImage} className="img-fluid" />
                <div className="card-body">
                    <h3 className="card-title">{productName}</h3>
                    <p className="card-text">{productDescription}</p>
                    <p className="card-text">{productPrice}</p>

                </div>
            </div>
        </>
    )
}

