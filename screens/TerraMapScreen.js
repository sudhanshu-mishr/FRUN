import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import { useNavigation } from '@react-navigation/native';
import { VADODARA_CENTER } from '../utils/vadodaraConfig';
import { MAPBOX_TOKEN, getColorForOwner, FEATURE_COLLECTION_TEMPLATE } from '../utils/mapHelpers';
import { useTerritories } from '../hooks/useTerritories';
import { auth } from '../firebase';
import TerritoryLegend from '../components/TerritoryLegend';

// Set access token
MapboxGL.setAccessToken(MAPBOX_TOKEN);

const TerraMapScreen = () => {
  const navigation = useNavigation();
  const territories = useTerritories();
  const currentUser = auth.currentUser;

  // Convert territories to GeoJSON features
  const territoryFeatures = {
    ...FEATURE_COLLECTION_TEMPLATE,
    features: territories.map(t => ({
      type: 'Feature',
      properties: {
        id: t.id,
        ownerId: t.ownerId,
        color: getColorForOwner(t.ownerId, currentUser?.uid)
      },
      geometry: t.polygonGeoJSON.geometry // Assuming polygonGeoJSON stores the full Feature or Geometry
    }))
  };

  const onStartRun = () => {
    navigation.navigate('RunTracker');
  };

  return (
    <View style={styles.container}>
      <MapboxGL.MapView style={styles.map} styleURL={MapboxGL.StyleURL.Dark}>
        <MapboxGL.Camera
          zoomLevel={12}
          centerCoordinate={VADODARA_CENTER}
        />

        {/* Render Territories */}
        <MapboxGL.ShapeSource id="territoriesSource" shape={territoryFeatures}>
          <MapboxGL.FillLayer
            id="territoriesFill"
            style={{
              fillColor: ['get', 'color'],
              fillOpacity: 0.5,
              fillOutlineColor: '#ffffff'
            }}
          />
        </MapboxGL.ShapeSource>

        <MapboxGL.UserLocation visible={true} />
      </MapboxGL.MapView>

      <TerritoryLegend />

      {/* Profile FAB */}
      <TouchableOpacity
        style={styles.profileFab}
        onPress={() => navigation.navigate('Profile')}
      >
        <Text style={styles.fabText}>👤</Text>
      </TouchableOpacity>

      {/* Leaderboard FAB */}
      <TouchableOpacity
        style={styles.leaderboardFab}
        onPress={() => navigation.navigate('Leaderboard')}
      >
        <Text style={styles.fabText}>🏆</Text>
      </TouchableOpacity>

      {/* Start Run Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.startButton} onPress={onStartRun}>
          <Text style={styles.startButtonText}>START RUN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 30,
    width: '100%',
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 5,
  },
  startButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileFab: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'white',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  leaderboardFab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: 'white',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabText: {
    fontSize: 24,
  },
});

export default TerraMapScreen;
