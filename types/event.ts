export interface Event {
  id: number;
  name: string;
  korean?: string;
  dates: [string, string][];
  pokemon: string[];
  imageUrl: string;
  newsUrl: string;
  collectible?: string;
  collectionNotes?: string;
  exchangeCount?: number;
}
