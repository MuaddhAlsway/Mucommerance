import { Heart, Truck, RotateCcw, ShieldCheck } from "lucide-react";

interface ProductDetailsProps {
  product: Product;
  selectedSize: string | null;
  selectedColor: string;
  setSelectedSize: (size: string) => void;
  setSelectedColor: (color: string) => void;
  onAddToCart: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

export default function ProductDetails({
  product,
  selectedSize,
  selectedColor,
  setSelectedSize,
  setSelectedColor,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductDetailsProps) {
  return (
    <div className="sticky top-24">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">
        {product.category}
      </p>

      <h1 className="text-4xl font-light mb-4">
        {product.name}
      </h1>

      <div className="flex items-center gap-3 mb-8">
        <span className="text-2xl font-semibold">
          ${product.price}
        </span>

        {product.originalPrice && (
          <>
            <span className="line-through text-zinc-400">
              ${product.originalPrice}
            </span>

            <span className="text-red-500 text-sm">
              Sale
            </span>
          </>
        )}
      </div>

      {/* Colors */}

      <div className="mb-8">
        <p className="text-sm font-medium mb-3">
          Color
        </p>

        <div className="flex gap-3">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full border-2 ${
                selectedColor === color
                  ? "border-black"
                  : "border-zinc-300"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}

      <div className="mb-8">
        <p className="text-sm font-medium mb-3">
          Size
        </p>

        <div className="grid grid-cols-4 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`border py-3 text-sm ${
                selectedSize === size
                  ? "bg-black text-white"
                  : ""
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mb-8">
        <button
          onClick={onAddToCart}
          className="w-full bg-black text-white py-4 uppercase tracking-widest text-xs"
        >
          Add To Bag
        </button>

        <button
          onClick={onToggleWishlist}
          className="w-full border py-4 flex items-center justify-center gap-2"
        >
          <Heart
            className={
              isWishlisted
                ? "fill-black"
                : ""
            }
            size={16}
          />

          Save For Later
        </button>
      </div>

      <div className="border-t pt-6 space-y-5">
        <div className="flex gap-3">
          <Truck size={18} />
          <span className="text-sm">
            Free Delivery over $150
          </span>
        </div>

        <div className="flex gap-3">
          <RotateCcw size={18} />
          <span className="text-sm">
            30 Day Returns
          </span>
        </div>

        <div className="flex gap-3">
          <ShieldCheck size={18} />
          <span className="text-sm">
            Secure Checkout
          </span>
        </div>
      </div>

      <div className="mt-10 border-t pt-8">
        <h3 className="font-medium mb-4">
          Product Details
        </h3>

        <p className="text-zinc-600 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-6">
          <strong>Material:</strong>
          <p>{product.material}</p>
        </div>
      </div>
    </div>
  );
}