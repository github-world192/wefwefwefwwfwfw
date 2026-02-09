
export enum AppTab {
  EXPLORE = 'EXPLORE',
  GUIDE = 'GUIDE',
  SAVED = 'SAVED',
  PROFILE = 'PROFILE'
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  tag: string;
  imageUrl: string;
}

export interface Festival {
  id: string;
  name: string;
  location: string;
  date: string;
  status: string;
  imageUrl: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface ItineraryDay {
  day: number;
  activities: {
    time: string;
    title: string;
    description: string;
  }[];
}

export interface Itinerary {
  destination: string;
  days: ItineraryDay[];
}
