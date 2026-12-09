
export type CruiseCategory =
  | 'rivers'
  | 'bridges'
  | 'dinner'
  | 'meteor'
  | 'winter'
  | 'day';

export interface Cruise {
  id: string;
  title: string;
  description: string;
  category: CruiseCategory;
  image: string;
  duration: string;
  priceFrom: number;
  featured?: boolean;
  season: 'summer' | 'winter' | 'all';
}
