function WeatherCard({ weather }) {
  const { location, current } = weather;

  return (
    <div className="mt-6 p-6 bg-white shadow-md rounded-lg text-center w-80">
      <h2 className="text-xl font-bold mb-2">{location.name}, {location.country}</h2>
      <img
        src={current.condition.icon}
        alt={current.condition.text}
        className="mx-auto"
      />
      <p className="text-2xl font-semibold">{current.temp_c}°C</p>
      <p className="capitalize">{current.condition.text}</p>
      <p className="text-gray-500">Humedad: {current.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
