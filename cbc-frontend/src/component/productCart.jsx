import './productCart.css';
function ProductCart({ name, price, image }) {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden border">

      {/* Product Image */}
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
      />

      {/* Product Details */}
      <div className="p-4">

        <h2 className="text-lg font-semibold text-gray-700">
          {name}
        </h2>

        <p className="text-green-600 text-xl font-bold mt-2">
          {price}
          <span className="text-gray-400 text-sm"> /=</span>
        </p>

        <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg">
          View more
        </button>

      </div>
    </div>
  )
}

export default ProductCart