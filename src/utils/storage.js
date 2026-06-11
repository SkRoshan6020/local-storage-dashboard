const STORAGE_KEY = "analyticsData";
const EXPIRY_TIME = 60 * 60 * 1000; // 1 hour

export function saveData(data) {
  const item = {
    data: data,
    timestamp: Date.now(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(item));
}

export function getData() {
  try {
    const item = localStorage.getItem(STORAGE_KEY);

    if (!item) {
      return null;
    }

    const parsed = JSON.parse(item);

    if (Date.now() - parsed.timestamp > EXPIRY_TIME) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed.data;
  } catch (error) {
    return null;
  }
}