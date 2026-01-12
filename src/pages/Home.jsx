import { rooms } from "../data/rooms";
import RoomGrid from "../components/RoomGrid";
import { useAmbiance } from "../context/AmbianceContext";
import { motion } from "framer-motion";

export default function Home() {
  const { scene } = useAmbiance();

  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
    >
      <h1 className="title">Rooms</h1>
      <RoomGrid rooms={rooms} scene={scene} />
    </motion.section>
  );
}
