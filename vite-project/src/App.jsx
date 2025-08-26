import { useState } from "react";
import Product from "./components/Product";
import "./index.css";

const App = () => {
  const items = [
    {
      img_url: "https://miro.medium.com/v2/resize:fit:1024/1*rnsrSpcyKn90fM_Mjtx3dA.png",
      Name: "Perfume",
      Description: "A stylish perfume bottle that captures elegance and luxury in every drop",
      Price: "500",
      Discounted_price: "450",
      Rating: "4.5",
    },
    {
      img_url: "https://jayjays.jgl.com.au/MJ/aurora/images/products/tiny/971020_navybear_t.jpg",
      Name: "Cap",
      Description: "Lightweight head cap for comfort, style, and everyday protection.",
      Price: "250",
      Discounted_price: "200",
      Rating: "4.0",
    },
    {
      img_url: "https://www.marketing91.com/wp-content/uploads/2018/05/Cosmetic-Brands.jpg",
      Name: "Cosmetics",
      Description: "Premium cosmetics that enhance your natural beauty with gentle, skin-friendly formulas.",
      Price: "2500",
      Discounted_price: "2000",
      Rating: "4.8",
    },
    {
      img_url: "https://static.vecteezy.com/system/resources/previews/017/054/078/original/headphones-design-3d-rendering-for-product-mockup-free-png.png",
      Name: "Headphone",
      Description: "High-quality headphones delivering rich sound and all-day comfort.",
      Price: "3000",
      Discounted_price: "2500",
      Rating: "4.2",
    }
  ];

  const [favorites, setFavorites] = useState(Array(items.length).fill(false));

  
  const toggleFavorite = (index) => {
  const updatedFavorites = [...favorites];
  updatedFavorites[index] = !updatedFavorites[index];
  setFavorites(updatedFavorites);

  if (updatedFavorites[index]) {
    console.log(`"${items[index].Name}" added to favorites `);
  } else {
    console.log(`"${items[index].Name}" removed from favorites`);
  }
};


  return (
    <>
      <h1>Home Page</h1>
      <div className="product-list">
        {items.map((product, index) => (
          <div className="product-card" key={index}>
            <Product
              {...product}
              isFavorite={favorites[index]}
              onToggleFavorite={() => toggleFavorite(index)}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
