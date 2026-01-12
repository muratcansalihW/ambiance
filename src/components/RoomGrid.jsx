import RoomCard from "./RoomCard";

export default function RoomGrid({ rooms, scene = "day" }) {
  return (
    <section className="grid">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          id={room.id}
          title={room.title}
          price={room.price}
          description={room.description}
          imageUrl={room.images[scene]}
          scene={scene}
        />
      ))}
    </section>
  );
}
