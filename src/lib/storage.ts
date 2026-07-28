import AsyncStorage from '@react-native-async-storage/async-storage';

const parse = (v: string | null) => {
  try {
    return v ? JSON.parse(v) : null;
  } catch (e) {
    return null;
  }
};

const storage = {
  async get(key: string) {
    const raw = await AsyncStorage.getItem(key);
    return parse(raw);
  },
  async set(key: string, value: any) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  async remove(key: string) {
    await AsyncStorage.removeItem(key);
  },
};

export default storage;
