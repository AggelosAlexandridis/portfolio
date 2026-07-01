"use client";
import { MapContainer, TileLayer, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function Map() {
  const position: [number, number] = [38.02, 23.74];

  return (
    <MapContainer
      center={position}
      zoom={10}
      scrollWheelZoom={false}
      className="w-full h-full z-0"
      attributionControl={false}
      zoomControl={false}
    >
      <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

      {/* The glowing circle */}
      <Circle
        center={position}
        radius={8000}
        pathOptions={{
          color: "#34d399",
          fillColor: "#34d399",
          fillOpacity: 0.15,
          weight: 2,
        }}
      />
    </MapContainer>
  );
}
