import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img src={product.image} alt={product.name} className="w-full h-128 object-cover"/>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        <p className="text-gray-600 mt-1">${product.price}</p>
        <Link 
          to={`/product/${product.id}`} 
          className="mt-3 inline-block bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-500"
        >
          View
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
