export type MediaCredit = {
  creator: string;
  source: string;
  license: string;
  originalUrl: string;
  downloadedAt: string;
};

export type EditorialImage = {
  src: `/media/${string}`;
  alt: string;
  width: number;
  height: number;
  credit: MediaCredit;
};
