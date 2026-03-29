import { use } from "react";
import CardStore from "./CardStore";

const Card = ({ getDataPromise, carts, setCarts }) => {
  const cards = use(getDataPromise);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 py-10">
      {cards.map((card, id) => (
        <div key={id}>
          <CardStore card={card} carts={carts} setCarts={setCarts}></CardStore>
        </div>
      ))}
    </div>
  );
};

export default Card;
