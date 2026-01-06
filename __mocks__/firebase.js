// Mock Firebase
const mockAuth = {
  currentUser: null,
  onAuthStateChanged: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
};

const mockDb = {
  collection: jest.fn(),
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn(),
};

const mockRealtimeDb = {
  ref: jest.fn(),
  onValue: jest.fn(),
  set: jest.fn(),
};

export const auth = mockAuth;
export const db = mockDb;
export const realtimeDb = mockRealtimeDb;

export const initializeApp = jest.fn();
export const getAuth = jest.fn(() => mockAuth);
export const getFirestore = jest.fn(() => mockDb);
export const getDatabase = jest.fn(() => mockRealtimeDb);
