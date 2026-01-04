import turf from '@turf/turf';

export const detectTerritory = (gpsPoints) => {
  if (!gpsPoints || gpsPoints.length < 3) return null;

  try {
    const line = turf.lineString(gpsPoints);
    const startPoint = turf.point(gpsPoints[0]);

    // Check if the loop is closed or near closed (within 10 meters)
    // Using buffer logic as requested
    const bufferedLine = turf.buffer(line, 0.01, {units: 'kilometers'});

    // If we have enough points and the start point is inside the buffer of the rest of the line (implying closure)
    // Actually the logic provided in prompt was:
    // const closesLoop = turf.booleanPointInPolygon(startPoint, turf.buffer(line, 0.01, {units: 'kilometers'}));

    const closesLoop = turf.booleanPointInPolygon(startPoint, bufferedLine);

    if (closesLoop) {
      // Create a closed polygon. Ensure first and last points are same.
      const closedPoints = [...gpsPoints];
      if (closedPoints[0][0] !== closedPoints[closedPoints.length - 1][0] ||
          closedPoints[0][1] !== closedPoints[closedPoints.length - 1][1]) {
        closedPoints.push(closedPoints[0]);
      }

      const polygon = turf.polygon([closedPoints]);

      // Calculate area
      const areaSqMeters = turf.area(polygon);
      const areaKm2 = areaSqMeters / 1e6;

      // Only return if it meets criteria (e.g. valid polygon, maybe min area check handled by caller)
      return {
        polygon: turf.truncate(polygon),
        areaKm2: areaKm2
      };
    }
  } catch (error) {
    console.error("Error detecting territory:", error);
  }
  return null;
};
