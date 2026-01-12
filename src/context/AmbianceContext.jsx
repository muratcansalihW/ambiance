import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const AmbianceContext = createContext(null);

const STORAGE_KEY = "ambiyans:v1";

const initialState = {
  theme: "day", // "day" | "night"
  lightsOn: false, // boolean
};

// İş kuralı: theme/lights değişince hangi sahne?
function getScene(theme, lightsOn) {
  if (theme === "day") return "day";
  return lightsOn ? "nightLights" : "night";
}

// Reducer: state değişikliklerinin tek noktası
function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME": {
      const nextTheme = state.theme === "day" ? "night" : "day";

      // KURAL: day olunca lightsOn false olmalı
      if (nextTheme === "day") {
        return { theme: "day", lightsOn: false };
      }

      return { ...state, theme: nextTheme };
    }

    case "TOGGLE_LIGHTS": {
      const nextLights = !state.lightsOn;

      // KURAL: lights açılırsa night'a geç
      if (nextLights && state.theme === "day") {
        return { theme: "night", lightsOn: true };
      }

      // KURAL: day modunda lights true olamaz (extra güvenlik)
      if (state.theme === "day") {
        return { ...state, lightsOn: false };
      }

      return { ...state, lightsOn: nextLights };
    }

    case "HYDRATE": {
      // localStorage'dan gelen state'i yükle
      // Güvenlik: bozuk veri gelirse default'a düş
      const payload = action.payload;
      if (!payload || (payload.theme !== "day" && payload.theme !== "night")) {
        return state;
      }
      if (payload.theme === "day") {
        return { theme: "day", lightsOn: false };
      }
      return { theme: "night", lightsOn: !!payload.lightsOn };
    }

    default:
      return state;
  }
}

export function AmbianceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 1) İlk açılışta localStorage'dan oku
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      dispatch({ type: "HYDRATE", payload: parsed });
    } catch {
      // ignore: bozuk JSON vs
    }
  }, []);

  // 2) State değişince localStorage'a yaz
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // Derived values (türetilmiş değerler)
  const scene = useMemo(() => getScene(state.theme, state.lightsOn), [state]);

  const value = useMemo(() => {
    return {
      theme: state.theme,
      lightsOn: state.lightsOn,
      scene,
      toggleTheme: () => dispatch({ type: "TOGGLE_THEME" }),
      toggleLights: () => dispatch({ type: "TOGGLE_LIGHTS" }),
    };
  }, [state, scene]);

  return (
    <AmbianceContext.Provider value={value}>
      {children}
    </AmbianceContext.Provider>
  );
}

export function useAmbiance() {
  const ctx = useContext(AmbianceContext);
  if (!ctx) throw new Error("useAmbiance must be used within AmbianceProvider");
  return ctx;
}
