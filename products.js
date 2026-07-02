export const products = [
  {
    id: 'boat-headphone',
    image: 'Images/boatHeadphone.jpg',
    name: 'Boat Headphones',
    category: 'electronics',
    price: 999,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'electric-bike',
    image: 'Images/Bike.jpg',
    name: 'Electric Bike',
    category: 'electronics',
    price: 1330000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'chips-lays',
    image: 'Images/chips.jpg',
    name: 'Chips Lays',
    category: 'groceries',
    price: 50,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'coca-cola',
    image: 'Images/coldrink.jpg',
    name: 'Coca-Cola',
    category: 'groceries',
    price: 50,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'earbuds',
    image: 'Images/earBuds.jpg',
    name: 'EarBuds',
    category: 'electronics',
    price: 990,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'iphone-16-pro-max',
    image: 'Images/iphone16pro-max.jpg',
    name: 'iPhone 16 ProMax',
    category: 'electronics',
    price: 154000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'keyboard',
    image: 'Images/keyboard.jpg',
    name: 'Keyboard',
    category: 'stationery',
    price: 500,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'macbook',
    image: 'Images/mackbook.jpg',
    name: 'MacBook',
    category: 'electronics',
    price: 110000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'moto-g96',
    image: 'Images/motog96.jpg',
    name: 'Moto G96',
    category: 'electronics',
    price: 21000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'noise-watch',
    image: 'Images/NoiseSmartWatch.webp',
    name: 'Noise Watch',
    category: 'electronics',
    price: 5000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'trimax',
    image: 'Images/pen.jpg',
    name: 'Trimax Pen',
    category: 'stationery',
    price: 100,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'samsung-s26',
    image: 'Images/samsungMobile.jpg',
    name: 'Samsung S26',
    category: 'electronics',
    price: 150000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'sony-tv',
    image: 'Images/tV.jpg',
    name: 'Sony TV',
    category: 'electronics',
    price: 40000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'wallet',
    image: 'Images/wallet.jpg',
    name: 'Pure Leather Wallet',
    category: 'fashion',
    price: 150,
    rating: {
      stars: 4.5,
      count: 12500
    }
  },
  {
    id: 'drone',
    image: 'Images/droneImg.jpg',
    name: 'Drone by Satvik Group',
    category: 'electronics',
    price: 2000,
    rating: {
      stars: 4.5,
      count: 12500
    }
  }
];

export function getProductById(productId) {
  return products.find((product) => product.id === productId);
}
