"use client";
import { useState } from "react";

export default function Home() {
  const [distance, setDistance] = useState("");
  const [fuelConsumption, setFuelConsumption] = useState("");
  const [fuelPrice, setFuelPrice] = useState("");
  const [result, setResult] = useState(0);
  const [history, setHistory] = useState<{distance: string, fuelConsumption: string, fuelPrice: string, cost: string}[]>([]);

  function calculate() {
    const cost = (Number(distance) / 100) * Number(fuelConsumption) * Number(fuelPrice);
    setResult(cost);
    setHistory([...history, { distance, fuelConsumption, fuelPrice, cost: cost.toFixed(2) }]);
  }

  function reset() {
    setDistance("");
    setFuelConsumption("");
    setFuelPrice("");
    setResult(0);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Fuel Cost Calculator</h1>

        <div className="flex flex-col gap-4">
          <input
            type="number"
            placeholder="Distance (km)"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 outline-none"
          />
          <input
            type="number"
            placeholder="Fuel consumption (L/100km)"
            value={fuelConsumption}
            onChange={(e) => setFuelConsumption(e.target.value)}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 outline-none"
          />
          <input
            type="number"
            placeholder="Fuel price (ZMW per litre)"
            value={fuelPrice}
            onChange={(e) => setFuelPrice(e.target.value)}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 outline-none"
          />
          <div className="flex gap-3">
            <button
              onClick={calculate}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
            >
              Calculate
            </button>
            <button
              onClick={reset}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="mt-6 bg-gray-700 p-4 rounded-lg text-sm text-gray-300">
          <p>Distance: {distance} km</p>
          <p>Fuel consumption: {fuelConsumption} L/100km</p>
          <p>Fuel price: ZMW {fuelPrice} per litre</p>
          <p className="text-white font-bold text-lg mt-2">Estimated cost: ZMW {result.toFixed(2)}</p>
        </div>

        {history.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-bold mb-3">History</h2>
            {history.map((item, index) => (
              <div key={index} className="bg-gray-700 p-3 rounded-lg mb-2 text-sm text-gray-300 flex justify-between items-center">
                <div>
                  <p>{item.distance}km • {item.fuelConsumption}L/100km • ZMW {item.fuelPrice}/L</p>
                  <p className="text-white font-bold">ZMW {item.cost}</p>
                </div>
                <button
                  onClick={() => setHistory(history.filter((_, i) => i !== index))}
                  className="text-red-400 hover:text-red-300 ml-4 text-lg"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}