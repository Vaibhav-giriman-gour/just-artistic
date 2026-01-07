import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { addItem } from "../store/cartSlice";
import { ShoppingCart } from "lucide-react";

interface ProductCartProps {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    category: 'watercolor' | 'acrylic' | 'charcoal';
}

const ProductCard: React.FC<ProductCartProps> = ({ id, name, price, imageUrl, category }) => {
    const dispatch = useDispatch();

    const handleAddToCart = useCallback(() => {
        dispatch(addItem({ id, name, price, quantity: 1, imageUrl }));
    }, [dispatch, id, name, price, imageUrl]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`product-card card-theme-${category}`}
            whileHover={{ y: -5 }}
        >
            <div className="image-wrapper">
                <img src={imageUrl} alt={name} />
            </div>
            <div className="card-details">
                <h3>{name}</h3>
                <p>Category: {category}</p>
                <p>Price: ${price.toFixed(2)}</p>
                <button className="add-btn" onClick={handleAddToCart}>
                    <ShoppingCart size={16} />
                    Add to Cart
                </button>
            </div>

        </motion.div>
    )
}
export default ProductCard;