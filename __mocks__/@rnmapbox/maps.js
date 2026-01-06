// Mock Mapbox
import React from 'react';
import { View } from 'react-native';

const MapView = (props) => {
  return <View {...props}>{props.children}</View>;
};

const Camera = (props) => {
  return <View {...props} />;
};

const UserLocation = (props) => {
  return <View {...props} />;
};

const ShapeSource = (props) => {
  return <View {...props}>{props.children}</View>;
};

const FillLayer = (props) => {
  return <View {...props} />;
};

const LineLayer = (props) => {
  return <View {...props} />;
};

const Mapbox = {
  MapView,
  Camera,
  UserLocation,
  ShapeSource,
  FillLayer,
  LineLayer,
  setAccessToken: jest.fn(),
};

export default Mapbox;
export { MapView, Camera, UserLocation, ShapeSource, FillLayer, LineLayer };
