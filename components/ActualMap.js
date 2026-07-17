// components/ActualMap.js
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const mapIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function ActualMap({ data = [] }) {
  return (
    <MapContainer
      center={[10.762622, 106.660172]}
      zoom={11}
      scrollWheelZoom={false}
      style={{ width: '100%', height: '100%', borderRadius: '1rem' }}
    >
      <TileLayer
        attribution='&copy; CARTO'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {data.map((loc) => (
        <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={mapIcon}>
          <Popup>
            <div className="p-1">
              <span className="text-[9px] font-black text-indigo-400 block tracking-wider uppercase mb-0.5">{loc.tag}</span>
              <h4 className="text-xs font-bold text-slate-100">{loc.title}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">{loc.description}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}