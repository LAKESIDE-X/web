import React from 'react';
import { ShoppingCart, AlertCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  prescriptionRequired: boolean;
  inStock: boolean;
  discount?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#C0C3B9] hover:shadow-md transition-shadow duration-200">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
            -{product.discount}%
          </div>
        )}
        {product.prescriptionRequired && (
          <div className="absolute top-2 right-2 bg-[#769382] text-white px-2 py-1 rounded text-xs font-medium flex items-center">
            <AlertCircle className="h-3 w-3 mr-1" />
            Rx
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{product.category}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {!product.inStock ? (
          <div className="space-y-2">
            <p className="text-red-600 text-sm font-medium">Out of Stock</p>
            <button className="w-full bg-gray-100 text-gray-500 py-2 px-4 rounded-lg text-sm font-medium cursor-not-allowed">
              Notify Me
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAddToCart(product.id)}
            className="w-full bg-[#769382] hover:bg-[#769382]/90 text-white py-2 px-4 rounded-lg text-sm font-medium flex items-center justify-center transition-colors"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;