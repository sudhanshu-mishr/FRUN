import { useState, useEffect } from 'react';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export const useTerritories = () => {
  const [territories, setTerritories] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "territories"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const terrs = [];
      querySnapshot.forEach((doc) => {
        terrs.push({ id: doc.id, ...doc.data() });
      });
      setTerritories(terrs);
    });

    return () => unsubscribe();
  }, []);

  return territories;
};
