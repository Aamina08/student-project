import { FaHeart } from "react-icons/fa";
const Product = ({ img_url, Name, Description, Price, Discounted_price, Rating, isFavorite, onToggleFavorite }) => {
  return (
    <div>
      <div style={{ position: "relative" }}>

        <img src={img_url} alt={Name} />
      </div>
      <p>Name:{Name}</p>
      <p>Description: {Description}</p>
      <p>Price:{Price}</p>
      <p>Discounted Price:{Discounted_price}</p>
      <p>Rating:{Rating}</p>

      <FaHeart
        onClick={onToggleFavorite}
        className={`favorite-icon ${isFavorite ? "red" : "gray"}`}
        size={28}
      />
    </div>
  );
};

export default Product;
