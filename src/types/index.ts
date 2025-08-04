export type Zone = {
  id: string;
  lat: number;
  lng: number;
  safetyLevel: 'safe' | 'unsafe';
  review: string;
  user: string;
};

export type Contact = {
  id: string;
  name: string;
  phone: string;
};

export type Alert = {
  id: string;
  timestamp: Date;
  location: {
    lat: number;
    lng: number;
  };
};
