import React from 'react';
import renderer from 'react-test-renderer';
import App from './App';

// Mock dependencies
jest.mock('./firebase');
jest.mock('@rnmapbox/maps');

describe('<App />', () => {
  it('renders correctly', () => {
    const tree = renderer.create(<App />).toJSON();
    expect(tree).toBeDefined();
  });
});
