
import React, { useEffect, useRef, useState } from 'react';
import { MapPin, User, Truck } from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface Location {
  lat: number;
  lng: number;
}

interface DeliveryMapProps {
  customerLocation: Location;
  riderLocation: Location;
  riderName: string;
  estimatedArrival: string;
}

const DeliveryMap: React.FC<DeliveryMapProps> = ({
  customerLocation,
  riderLocation,
  riderName,
  estimatedArrival
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const customerMarker = useRef<mapboxgl.Marker | null>(null);
  const riderMarker = useRef<mapboxgl.Marker | null>(null);

  // Calculate distance between two points
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const distance = calculateDistance(
    customerLocation.lat, customerLocation.lng,
    riderLocation.lat, riderLocation.lng
  ).toFixed(1);

  // Initialize map when token is provided
  useEffect(() => {
    if (!mapboxToken || !mapContainer.current || map.current) return;

    mapboxgl.accessToken = mapboxToken;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [customerLocation.lng, customerLocation.lat],
        zoom: 13
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Create custom marker elements
      const customerEl = document.createElement('div');
      customerEl.className = 'customer-marker';
      customerEl.style.width = '40px';
      customerEl.style.height = '40px';
      customerEl.style.borderRadius = '50%';
      customerEl.style.backgroundColor = '#3B82F6';
      customerEl.style.border = '3px solid white';
      customerEl.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
      customerEl.innerHTML = '<div style="color: white; display: flex; align-items: center; justify-content: center; height: 100%; font-size: 18px;">🏠</div>';

      const riderEl = document.createElement('div');
      riderEl.className = 'rider-marker';
      riderEl.style.width = '40px';
      riderEl.style.height = '40px';
      riderEl.style.borderRadius = '50%';
      riderEl.style.backgroundColor = '#10B981';
      riderEl.style.border = '3px solid white';
      riderEl.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
      riderEl.style.animation = 'pulse 2s infinite';
      riderEl.innerHTML = '<div style="color: white; display: flex; align-items: center; justify-content: center; height: 100%; font-size: 18px;">🚚</div>';

      // Add markers
      customerMarker.current = new mapboxgl.Marker(customerEl)
        .setLngLat([customerLocation.lng, customerLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML('<div><strong>Your Location</strong></div>'))
        .addTo(map.current);

      riderMarker.current = new mapboxgl.Marker(riderEl)
        .setLngLat([riderLocation.lng, riderLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML(`<div><strong>${riderName}</strong><br/>Your delivery rider</div>`))
        .addTo(map.current);

      // Fit map to show both markers
      const bounds = new mapboxgl.LngLatBounds();
      bounds.extend([customerLocation.lng, customerLocation.lat]);
      bounds.extend([riderLocation.lng, riderLocation.lat]);
      map.current.fitBounds(bounds, { padding: 50 });

      // Add CSS for pulse animation
      const style = document.createElement('style');
      style.textContent = `
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `;
      document.head.appendChild(style);

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [mapboxToken, customerLocation, riderLocation, riderName]);

  // Update rider location
  useEffect(() => {
    if (map.current && riderMarker.current && mapboxToken) {
      riderMarker.current.setLngLat([riderLocation.lng, riderLocation.lat]);
    }
  }, [riderLocation, mapboxToken]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Live Tracking</h3>
        <div className="text-sm text-gray-600 dark:text-gray-300">
          ETA: {estimatedArrival}
        </div>
      </div>

      {/* Map Container */}
      <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg h-64 mb-4 overflow-hidden">
        {!mapboxToken ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <MapPin className="h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-3">
              Enter your Mapbox token to see live map
            </p>
            <input
              type="text"
              placeholder="Enter Mapbox public token"
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              className="px-3 py-2 border rounded text-sm w-full max-w-xs dark:bg-gray-600 dark:border-gray-500 dark:text-white"
            />
            <p className="text-xs text-gray-400 mt-2 text-center">
              Get your token from mapbox.com
            </p>
          </div>
        ) : (
          <div ref={mapContainer} className="w-full h-full" />
        )}
      </div>

      {/* Rider Info */}
      <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500 rounded-full p-2">
              <User className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="font-medium text-emerald-800 dark:text-emerald-200">{riderName}</p>
              <p className="text-sm text-emerald-600 dark:text-emerald-300">{distance} km away</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">Arriving in</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-300">{estimatedArrival}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryMap;
