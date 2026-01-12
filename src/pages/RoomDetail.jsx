import { Link, useParams } from "react-router-dom";
import { rooms } from "../data/rooms";
import { useAmbiance } from "../context/AmbianceContext";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function RoomDetail() {
  const { scene } = useAmbiance();
  const { id } = useParams();
  const room = rooms.find((r) => r.id === id);

  const [flash, setFlash] = useState(false);
  const isLights = scene === "nightLights";

  useEffect(() => {
    if (scene === "nightLights" || scene === "night") {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 260);
      return () => clearTimeout(t);
    }
  }, [scene]);

  if (!room) {
    return (
      <div className="container">
        <h1 className="title">Room not found</h1>
        <Link className="link" to="/">
          ← Back to rooms
        </Link>
      </div>
    );
  }

  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Link className="link" to="/">
        ← Back to rooms
      </Link>

      <div className="detail">
        <div className="detail__media">
          <img
            className="detail__image"
            src={room.images[scene]}
            alt={`${room.title} - ${scene}`}
          />

          <AnimatePresence>
            {flash && (
              <motion.div
                key={`flash-detail-${room.id}-${scene}`}
                className={`lightFlash ${
                  isLights ? "lightFlash--on" : "lightFlash--off"
                }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>
        </div>

        <div className="detail__info">
          <h1 className="detail__title">{room.title}</h1>
          <div className="detail__price">
            ₺{room.price.toLocaleString("tr-TR")}
          </div>
          <p className="detail__desc">{room.description}</p>

          <button className="detail__cta">Buy set</button>
        </div>
      </div>
    </motion.section>
  );
}
