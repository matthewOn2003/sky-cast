export interface RadarFrame {
  time: number; // unix seconds
  path: string; // tile path segment, e.g. "/v2/radar/1731500000"
}

export interface RadarData {
  host: string; // tile host, e.g. "https://tilecache.rainviewer.com"
  frames: RadarFrame[]; // past frames, oldest first
}
