// Bedroom
import bedroomDay from "../assets/bedroom_1.png";
import bedroomNight from "../assets/bedroom_2.png";
import bedroomLights from "../assets/bedroom_3.png";

// Living Room
import livingDay from "../assets/l_room_1.png";
import livingNight from "../assets/l_room_2.png";
import livingLights from "../assets/l_room_3.png";

// Dining Room
import diningDay from "../assets/dining_1.png";
import diningNight from "../assets/dining_2.png";
import diningLights from "../assets/dining_3.png";

export const rooms = [
  {
    id: "bedroom",
    title: "Modern Bedroom",
    price: 29500,
    description:
      "Soft textures, calm colors and a cozy atmosphere designed for rest.",
    images: {
      day: bedroomDay,
      night: bedroomNight,
      nightLights: bedroomLights,
    },
  },
  {
    id: "living-room",
    title: "Living Room",
    price: 39900,
    description:
      "Comfortable seating, modern layout and a balanced lighting setup.",
    images: {
      day: livingDay,
      night: livingNight,
      nightLights: livingLights,
    },
  },
  {
    id: "dining-room",
    title: "Dining Room",
    price: 21900,
    description:
      "Warm dining ambience with natural tones and elegant lighting.",
    images: {
      day: diningDay,
      night: diningNight,
      nightLights: diningLights,
    },
  },
];
