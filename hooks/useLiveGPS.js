import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';

export const useLiveGPS = (isTracking) => {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [distance, setDistance] = useState(0);
  const [speed, setSpeed] = useState(0);

  const locationSubscription = useRef(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }
    })();
  }, []);

  useEffect(() => {
    if (isTracking) {
      startTracking();
    } else {
      stopTracking();
    }
    return () => stopTracking();
  }, [isTracking]);

  const startTracking = async () => {
    locationSubscription.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 1000,
        distanceInterval: 5,
      },
      (newLocation) => {
        const { latitude, longitude, speed } = newLocation.coords;
        const newPoint = [longitude, latitude];

        setLocation(newLocation);
        setSpeed(speed); // Speed in m/s

        setRouteCoordinates((prevRoute) => {
          const newRoute = [...prevRoute, newPoint];

          // Basic distance calculation
          if (prevRoute.length > 0) {
            // Simplified distance calc can be added here using Haversine or similar
            // For now, we rely on post-processing or assume simple aggregation if needed
            // But Mapbox usually handles display.
            // We can add turf.distance check here if needed for live stats.
          }
          return newRoute;
        });
      }
    );
  };

  const stopTracking = () => {
    if (locationSubscription.current) {
      locationSubscription.current.remove();
      locationSubscription.current = null;
    }
  };

  return { location, routeCoordinates, errorMsg, speed };
};
