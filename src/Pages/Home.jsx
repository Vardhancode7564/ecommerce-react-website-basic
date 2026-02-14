import ProductCard from "../Components/ProductCard";
import { getProducts } from "../data/products"
import { Link } from "react-router-dom"

export default function Home(){
    const products=getProducts();
    return(
        <div className="page">
            <div className="home-hero">
                <h1 className="home-title">Welcome to Shop Hub</h1>
                <p className="home-subtitle">Discover amazing product at great Prices</p>
            </div>
            <div className="container">
                <h2 className="page-title">Featured Products</h2>
                <div className="product-grid">
                    {products.map((product)=>(
                        <ProductCard product={product} key={product.id}/>
                    ))}
                </div>
            </div>
        </div>
    )
}