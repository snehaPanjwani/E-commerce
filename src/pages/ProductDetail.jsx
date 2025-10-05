import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-pink-50 py-8 text-center">
      <h1 className="text-3xl font-bold text-pink-600 mb-4">
        Product ID: {id}
      </h1>
      <p className="text-gray-600">Detailed product info will appear here ✨</p>
    </div>
  );
}

export default ProductDetail;
