export const restaurants = [
  {
    id: "r1",
    name: "Pizzeria Napoli",
    image: "/images/pizzeria.webp",
    rating: 4.5,
    deliveryTime: "25-35 min",
    menu: [
      { 
        id: "f1", 
        name: "Margherita", 
        price: 7.5, 
        category: "pizza", 
        description: "Rajčica, mozzarella, bosiljak",
        image: "/images/margherita.webp"
      },
      { 
        id: "f2", 
        name: "Capricciosa", 
        price: 9.0, 
        category: "pizza", 
        description: "Šunka, gljive, artičoke, masline",
        image: "/images/capricciosa.webp"
      },
      { 
        id: "f3", 
        name: "Cola 0.5L", 
        price: 2.5, 
        category: "drink", 
        description: "Hladno piće",
        image: "/images/cola.webp"
      }
    ]
  },
  {
    id: "r2",
    name: "Burger House",
    image: "/images/burger-house.webp",
    rating: 4.2,
    deliveryTime: "20-30 min",
    menu: [
      { 
        id: "f4", 
        name: "Cheeseburger", 
        price: 8.0, 
        category: "burger", 
        description: "Sir, salata, umak, hrskavi luk",
        image: "/images/cheeseburger.webp"
      },
      { 
        id: "f5", 
        name: "Double Burger", 
        price: 11.0, 
        category: "burger", 
        description: "Dvostruki odrezak, dvostruki sir",
        image: "/images/double-burger.webp"
      },
      { 
        id: "f6", 
        name: "Pommes frites", 
        price: 3.0, 
        category: "side", 
        description: "Slani štapići uz umak",
        image: "/images/pommes-frites.webp"
      }
    ]
  },
  {
    id: "r3",
    name: "Sushi Master",
    image: "/images/sushi-master.webp",
    rating: 4.8,
    deliveryTime: "35-45 min",
    menu: [
      { 
        id: "f7", 
        name: "California roll", 
        price: 12.0, 
        category: "sushi", 
        description: "8 komada, krab, avokado, krastavac",
        image: "/images/california-roll.webp"
      },
      { 
        id: "f8", 
        name: "Nigiri set", 
        price: 15.0, 
        category: "sushi", 
        description: "6 komada, losos i tuna",
        image: "/images/nigiri-set.webp"
      },
      { 
        id: "f9", 
        name: "Miso juha", 
        price: 3.0, 
        category: "soup", 
        description: "Tradicionalna japanska juha",
        image: "/images/miso-juha.webp"
      }
    ]
  }
];