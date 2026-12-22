import { create } from "zustand";
import { DEFAULT_MAP_VIEW, type MapViewState } from "@droneroute/shared";
import { api } from "@/lib/api";

interface ConfigState {
  selfHosted: boolean;
  googleClientId: string | null;
  mapboxToken: string;
  defaultMapView: MapViewState;
  satelliteSource: "mapbox" | "usgs";
  loaded: boolean;
  fetchConfig: () => Promise<void>;
}

export const useConfigStore = create<ConfigState>((set) => ({
  selfHosted: true,
  googleClientId: null,
  mapboxToken: "",
  defaultMapView: DEFAULT_MAP_VIEW,
  satelliteSource: "mapbox",
  loaded: false,

  fetchConfig: async () => {
    try {
      const res = await api.get<{
        selfHosted: boolean;
        googleClientId?: string;
        mapboxToken?: string;
        defaultMapView?: MapViewState;
        satelliteSource?: "mapbox" | "usgs";
      }>("/config");
      set({
        selfHosted: res.selfHosted,
        googleClientId: res.googleClientId ?? null,
        mapboxToken: res.mapboxToken ?? "",
        defaultMapView: res.defaultMapView ?? DEFAULT_MAP_VIEW,
        satelliteSource: res.satelliteSource ?? "mapbox",
        loaded: true,
      });
    } catch {
      // Fallback to self-hosted if config endpoint fails
      set({
        selfHosted: true,
        googleClientId: null,
        mapboxToken: "",
        defaultMapView: DEFAULT_MAP_VIEW,
        loaded: true,
      });
    }
  },
}));
