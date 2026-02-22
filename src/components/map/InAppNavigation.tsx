
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Navigation, X, MapPin, Clock } from 'lucide-react';
import { Button } from '../ui/button';

interface NavigationProps {
  destination: {
    lat: number;
    lng: number;
    name: string;
    address: string;
  };
  onClose: () => void;
  estimatedTime?: string;
}

const InAppNavigation: React.FC<NavigationProps> = ({ destination, onClose, estimatedTime = "15 mins" }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!mapboxToken || !mapContainer.current || map.current) return;

    mapboxgl.accessToken = mapboxToken;

    try {
      // Custom map style with Oros branding
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [destination.lng, destination.lat],
        zoom: 15,
        pitch: 45,
        bearing: 0
      });

      // Add custom styling
      map.current.on('style.load', () => {
        // Add custom layer styling for Oros theme
        map.current?.setPaintProperty('road-primary', 'line-color', '#EA580C');
        map.current?.setPaintProperty('road-secondary-tertiary', 'line-color', '#FB923C');
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Get user location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(userPos);

          // Add user marker
          const userEl = document.createElement('div');
          userEl.className = 'user-marker';
          userEl.style.width = '20px';
          userEl.style.height = '20px';
          userEl.style.borderRadius = '50%';
          userEl.style.backgroundColor = '#3B82F6';
          userEl.style.border = '3px solid white';
          userEl.style.boxShadow = '0 0 10px rgba(59, 130, 246, 0.5)';

          new mapboxgl.Marker(userEl)
            .setLngLat([userPos.lng, userPos.lat])
            .addTo(map.current!);

          // Add destination marker
          const destEl = document.createElement('div');
          destEl.style.width = '30px';
          destEl.style.height = '30px';
          destEl.style.borderRadius = '50%';
          destEl.style.backgroundColor = '#EA580C';
          destEl.style.border = '3px solid white';
          destEl.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
          destEl.innerHTML = '<div style="color: white; display: flex; align-items: center; justify-content: center; height: 100%; font-size: 16px;">📍</div>';

          new mapboxgl.Marker(destEl)
            .setLngLat([destination.lng, destination.lat])
            .setPopup(new mapboxgl.Popup().setHTML(`<div><strong>${destination.name}</strong><br/>${destination.address}</div>`))
            .addTo(map.current!);

          // Fit bounds to show both markers
          const bounds = new mapboxgl.LngLatBounds();
          bounds.extend([userPos.lng, userPos.lat]);
          bounds.extend([destination.lng, destination.lat]);
          map.current?.fitBounds(bounds, { padding: 50 });
        });
      }

    } catch (error) {
      console.error('Error initializing navigation map:', error);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [mapboxToken, destination]);

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Navigation className="h-6 w-6" />
          <div>
            <h3 className="font-semibold">{destination.name}</h3>
            <p className="text-sm opacity-90">{destination.address}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-orange-600">
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* ETA Bar */}
      <div className="bg-orange-100 dark:bg-orange-900/20 p-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <span className="text-sm font-medium text-orange-800 dark:text-orange-200">ETA: {estimatedTime}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <span className="text-sm text-orange-700 dark:text-orange-300">Following GPS route</span>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative">
        {!mapboxToken ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-gray-800">
            <Navigation className="h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-center mb-4">
              Enter your Mapbox token for in-app navigation
            </p>
            <input
              type="text"
              placeholder="Enter Mapbox public token"
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              className="px-4 py-2 border rounded-lg w-full max-w-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <p className="text-xs text-gray-400 mt-2 text-center">
              Get your token from mapbox.com
            </p>
          </div>
        ) : (
          <div ref={mapContainer} className="w-full h-full" />
        )}
      </div>

      {/* Bottom Actions */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="flex space-x-3">
          <Button 
            onClick={() => {
              if (userLocation) {
                const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`;
                window.open(googleMapsUrl, '_blank');
              }
            }}
            className="flex-1 bg-orange-500 hover:bg-orange-600"
          >
            Open in Google Maps
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close Navigation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InAppNavigation;
