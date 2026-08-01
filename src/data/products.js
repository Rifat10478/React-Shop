import pc1 from "../assets/images/pc1.png";
import pc2 from "../assets/images/pc2.png";
import mouse from "../assets/images/mouse.png";
import keyboard from "../assets/images/keyboard.png";
import headphone from "../assets/images/headphone.png";
import watch from "../assets/images/watch.png";

const products = [
  {
    id: 1,
    name: "Skytech Gaming Nebula Gaming PC Desktop, Intel Core i5 13400F, RTX 4060, 16GB RAM, 1TB SSD",
    price: 849.99,
    image: pc1,
    category: "PC",
  },
  {
    id: 2,
    name: "CyberPowerPC Gamer Master Gaming PC, Ryzen 5 5500, Radeon RX 6400",
    price: 649.99,
    image: pc2,
    category: "PC",
  },
  {
    id: 3,
    name: "Wireless Gaming Mouse RGB",
    price: 39.99,
    image: mouse,
    category: "Mouse",
  },
  {
    id: 4,
    name: "Mechanical RGB Keyboard",
    price: 89.99,
    image: keyboard,
    category: "Keyboard",
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: 99.99,
    image: headphone,
    category: "Audio",
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 199.99,
    image: watch,
    category: "Watch",
  },
];

export default products;