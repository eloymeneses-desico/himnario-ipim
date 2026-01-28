
export interface Stanza {
  number?: number;
  text: string;
  isChorus?: boolean;
}

export interface Hymn {
  id: string;
  number: number;
  title: string;
  author?: string;
  year?: string;
  tune?: string;
  stanzas?: Stanza[];
  lyrics?: string; // Soporte para la letra en formato string crudo
  category?: string;
}

export interface Folder {
  id: string;
  name: string;
  hymnCount: number;
  isPrimary?: boolean;
}
