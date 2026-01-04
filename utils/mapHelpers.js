// Mapbox and Geospatial helpers

export const MAPBOX_TOKEN = "YOUR_MAPBOX_PUBLIC_TOKEN";

export const FEATURE_COLLECTION_TEMPLATE = {
  type: 'FeatureCollection',
  features: []
};

export const getColorForOwner = (ownerId, currentUserId) => {
  if (ownerId === currentUserId) return '#FF6B35'; // Primary
  if (!ownerId) return '#888888'; // Unclaimed
  return '#2E86AB'; // Others (Deep Teal)
};
