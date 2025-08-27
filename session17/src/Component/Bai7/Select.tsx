import React from "react";

export const Select = () => {
  const [city, setCity] = React.useState<string>("");

  return (
    <div>
      <p>Thanh pho: {city}</p>
      <select
        name=""
        id=""
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="Ha Noi">Ha Noi</option>
        <option value="Ha Nam">Ha Nam</option>
        <option value="Ninh Binh">Ninh Binh</option>
        <option value="Thanh Hoa">Thanh Hoa</option>
      </select>
    </div>
  );
};
