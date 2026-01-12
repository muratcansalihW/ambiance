import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function RoomCard({
  id,
  title,
  price,
  description,
  imageUrl,
  scene,
}) {
  // "Instant change, but feels real-time":
  // Lights aç/kapa olunca 1 kez kısa bir overlay animasyonu oynatıyoruz.
  const [flash, setFlash] = useState(false);
  const isLights = scene === "nightLights";

  useEffect(() => {
    // scene değişimleri içinde sadece lights geçişinde flash olsun istiyoruz:
    // night <-> nightLights ya da day -> nightLights (auto night)
    if (scene === "nightLights" || scene === "night") {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 260);
      return () => clearTimeout(t);
    }
  }, [scene]);

  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -3 }}
    >
      <div className="card__media">
        {/* Görsel ham: crossfade yok, blur yok, glow yok */}
        <img className="card__image" src={imageUrl} alt={title} />

        {/* Işık hissi: SADECE anlık flash (smooth) */}
        <AnimatePresence>
          {flash && (
            <motion.div
              key={`flash-${id}-${scene}`}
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

      <div className="card__body">
        <div className="card__top">
          <h3 className="card__title">{title}</h3>
          <span className="card__price">₺{price.toLocaleString("tr-TR")}</span>
        </div>

        <p className="card__desc">{description}</p>

        <Link className="card__btn" to={`/room/${id}`}>
          View details
        </Link>
      </div>
    </motion.article>
  );
}
