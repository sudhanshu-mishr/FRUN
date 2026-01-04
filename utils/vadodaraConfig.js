// Vadodara specific configuration

export const VADODARA_CENTER = [73.1812, 22.3072]; // [lng, lat]

export const POPULAR_ROUTES = [
  {
    id: 'akota_stadium',
    name: 'Akota Stadium Loop',
    coordinates: [
      [73.1650, 22.2900], // Approximate coords
      [73.1680, 22.2900],
      [73.1680, 22.2930],
      [73.1650, 22.2930],
      [73.1650, 22.2900]
    ]
  },
  {
    id: 'fatehgunj_club',
    name: 'Fatehgunj Club Run',
    coordinates: [
      [73.1900, 22.3200], // Approximate coords
      [73.1950, 22.3200],
      [73.1950, 22.3250],
      [73.1900, 22.3250],
      [73.1900, 22.3200]
    ]
  }
];

export const LAUNCH_CHALLENGE = {
  title: "Claim Vadodara First!",
  targetArea: 0.0001, // 100m^2 in km^2
  description: "Claim 100m² territory in your first week to win a badge!"
};
