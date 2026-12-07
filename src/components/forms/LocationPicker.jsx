import React, { useCallback, useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/**
 * LocationPicker — pin a homestay on the map.
 *
 * Props (same contract as before):
 *   latitude, longitude : number | null   — current pin (controlled by the form)
 *   onChange(lat, lng)  : called when the pin is placed / dragged / removed (null, null)
 *
 * UX goals:
 *   - It must always be obvious whether a location is selected or not
 *     (amber "not selected" panel -> green "Location selected" panel + toast).
 *   - Three easy ways to pick: search a place, use current location, tap the map.
 *   - Pin drops with an animation, map zooms in close, pin stays draggable.
 *   - Street / Satellite toggle so owners can recognise their own building.
 *
 * Needs only the `leaflet` package (already used by the app).
 */

const DEFAULT_CENTER = [17.0, 73.3]; // Ratnagiri district
const DEFAULT_ZOOM = 9;
const PIN_ZOOM = 17;

// Rough bounds of Ratnagiri district (with a little margin) — used only for a soft warning.
const BOUNDS = { minLat: 16.3, maxLat: 18.2, minLng: 72.8, maxLng: 74.2 };
const insideRatnagiri = (lat, lng) =>
    lat >= BOUNDS.minLat && lat <= BOUNDS.maxLat && lng >= BOUNDS.minLng && lng <= BOUNDS.maxLng;

const r6 = (n) => Math.round(n * 1e6) / 1e6;
const shortAddress = (d) =>
    String(d)
        .split(",")
        .slice(0, 4)
        .map((s) => s.trim())
        .join(", ");

const NOMINATIM = "https://nominatim.openstreetmap.org";

async function fetchJson(url) {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("Request failed");
    return res.json();
}

const buildIcon = () =>
    L.divIcon({
        className: "lp-pin",
        html: `
            <div class="lp-pin-drop">
                <svg width="38" height="50" viewBox="0 0 38 50" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 1C9.6 1 2 8.6 2 18c0 12.7 17 30 17 30s17-17.3 17-30C36 8.6 28.4 1 19 1z"
                          fill="#ea580c" stroke="#ffffff" stroke-width="2.5"/>
                    <circle cx="19" cy="18" r="6.5" fill="#ffffff"/>
                </svg>
            </div>
            <div class="lp-pin-ring"></div>`,
        iconSize: [38, 50],
        iconAnchor: [19, 48],
    });

const TILE_STREET = {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    options: { maxZoom: 19, attribution: "© OpenStreetMap contributors" },
};
const TILE_SAT = {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    options: { maxZoom: 19, attribution: "Tiles © Esri" },
};
const TILE_SAT_LABELS = {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    options: { maxZoom: 19 },
};

export default function LocationPicker({ latitude, longitude, onChange }) {
    const mapEl = useRef(null);
    const mapRef = useRef(null);
    const markerRef = useRef(null);
    const tilesRef = useRef([]);
    const onChangeRef = useRef(onChange);
    const toastTimer = useRef(null);
    const revTimer = useRef(null);
    const revId = useRef(0);

    const [mapStyle, setMapStyle] = useState("street");
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [searching, setSearching] = useState(false);
    const [searchError, setSearchError] = useState("");
    const [locating, setLocating] = useState(false);
    const [geoError, setGeoError] = useState("");
    const [address, setAddress] = useState("");
    const [addrLoading, setAddrLoading] = useState(false);
    const [justPlaced, setJustPlaced] = useState(false);
    const [dragging, setDragging] = useState(false);

    onChangeRef.current = onChange;

    const hasPin = latitude != null && longitude != null && !Number.isNaN(Number(latitude));
    const lat = hasPin ? Number(latitude) : null;
    const lng = hasPin ? Number(longitude) : null;

    // ---- helpers (stable: only touch refs and state setters) ----------------

    const lookupAddress = useCallback((la, ln) => {
        clearTimeout(revTimer.current);
        const id = ++revId.current;
        setAddress("");
        setAddrLoading(true);
        revTimer.current = setTimeout(async () => {
            try {
                const d = await fetchJson(
                    `${NOMINATIM}/reverse?format=jsonv2&zoom=16&accept-language=en&lat=${la}&lon=${ln}`
                );
                if (id === revId.current && d && d.display_name) setAddress(shortAddress(d.display_name));
            } catch (e) {
                /* place name is a nice-to-have; ignore failures */
            } finally {
                if (id === revId.current) setAddrLoading(false);
            }
        }, 500);
    }, []);

    const commit = useCallback(
        (la, ln, opts = {}) => {
            const a = r6(la);
            const b = r6(ln);
            if (onChangeRef.current) onChangeRef.current(a, b);
            if (opts.address) {
                revId.current++;
                setAddrLoading(false);
                setAddress(opts.address);
            } else {
                lookupAddress(a, b);
            }
        },
        [lookupAddress]
    );

    const ensureMarker = useCallback(
        (la, ln) => {
            const map = mapRef.current;
            if (!map) return null;
            if (!markerRef.current) {
                const m = L.marker([la, ln], {
                    icon: buildIcon(),
                    draggable: true,
                    autoPan: true,
                    keyboard: true,
                    title: "Drag to adjust the location",
                }).addTo(map);
                m.on("dragstart", () => setDragging(true));
                m.on("dragend", () => {
                    setDragging(false);
                    const p = m.getLatLng();
                    commit(p.lat, p.lng);
                });
                markerRef.current = m;
            } else {
                markerRef.current.setLatLng([la, ln]);
            }
            return markerRef.current;
        },
        [commit]
    );

    const place = useCallback(
        (la, ln, opts = {}) => {
            const map = mapRef.current;
            if (!map) return;
            const m = ensureMarker(la, ln);
            if (m) m.setIcon(buildIcon()); // re-creates the icon so the drop animation plays
            commit(la, ln, { address: opts.address });

            setJustPlaced(true);
            clearTimeout(toastTimer.current);
            toastTimer.current = setTimeout(() => setJustPlaced(false), 2400);

            const target = opts.zoom != null ? opts.zoom : Math.max(map.getZoom(), 15);
            map.flyTo([la, ln], target, { duration: 0.8 });
        },
        [ensureMarker, commit]
    );

    // ---- map setup ----------------------------------------------------------

    useEffect(() => {
        const map = L.map(mapEl.current, {
            center: DEFAULT_CENTER,
            zoom: DEFAULT_ZOOM,
            zoomControl: true,
            scrollWheelZoom: false, // don't hijack page scrolling; enabled while the map has focus
        });
        map.attributionControl.setPrefix(false);
        mapRef.current = map;

        map.on("focus", () => map.scrollWheelZoom.enable());
        map.on("blur", () => map.scrollWheelZoom.disable());
        map.on("click", (e) => {
            setResults([]);
            place(e.latlng.lat, e.latlng.lng);
        });

        const t = setTimeout(() => map.invalidateSize(), 200);
        let ro = null;
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(() => map.invalidateSize());
            ro.observe(mapEl.current);
        }

        return () => {
            clearTimeout(t);
            clearTimeout(toastTimer.current);
            clearTimeout(revTimer.current);
            if (ro) ro.disconnect();
            map.remove();
            mapRef.current = null;
            markerRef.current = null;
            tilesRef.current = [];
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Street / Satellite layers
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;
        tilesRef.current.forEach((layer) => map.removeLayer(layer));
        const layers =
            mapStyle === "satellite"
                ? [
                      L.tileLayer(TILE_SAT.url, TILE_SAT.options),
                      L.tileLayer(TILE_SAT_LABELS.url, TILE_SAT_LABELS.options),
                  ]
                : [L.tileLayer(TILE_STREET.url, TILE_STREET.options)];
        layers.forEach((layer) => layer.addTo(map));
        tilesRef.current = layers;
    }, [mapStyle]);

    // Keep the marker in sync with the form (draft restore, form reset, etc.)
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        if (!hasPin) {
            if (markerRef.current) {
                map.removeLayer(markerRef.current);
                markerRef.current = null;
                map.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: false });
                setAddress("");
                setAddrLoading(false);
            }
            return;
        }

        const cur = markerRef.current ? markerRef.current.getLatLng() : null;
        const same = cur && Math.abs(cur.lat - lat) < 1e-6 && Math.abs(cur.lng - lng) < 1e-6;
        if (same) return;

        ensureMarker(lat, lng);
        map.setView([lat, lng], Math.max(map.getZoom(), 16), { animate: false });
        lookupAddress(lat, lng);
    }, [hasPin, lat, lng, ensureMarker, lookupAddress]);

    // ---- actions ------------------------------------------------------------

    const runSearch = async () => {
        const q = query.trim();
        if (q.length < 2) {
            setSearchError("Type a village or place name to search.");
            return;
        }
        setSearching(true);
        setSearchError("");
        setResults([]);
        try {
            const base =
                `${NOMINATIM}/search?format=jsonv2&limit=6&countrycodes=in&accept-language=en` +
                `&viewbox=${BOUNDS.minLng},${BOUNDS.maxLat},${BOUNDS.maxLng},${BOUNDS.minLat}&q=`;
            const hasRatnagiri = /ratnagiri/i.test(q);
            let data = await fetchJson(base + encodeURIComponent(hasRatnagiri ? q : `${q}, Ratnagiri`));
            if (!data.length && !hasRatnagiri) data = await fetchJson(base + encodeURIComponent(q));

            if (!data.length) {
                setSearchError(`No results for "${q}". Try a nearby village, or tap directly on the map.`);
            } else if (data.length === 1) {
                pickResult(data[0]);
            } else {
                setResults(data);
            }
        } catch (e) {
            setSearchError("Search isn't working right now. Please tap on the map to place your pin instead.");
        } finally {
            setSearching(false);
        }
    };

    const pickResult = (item) => {
        const name = item.name || String(item.display_name).split(",")[0];
        setQuery(name);
        setResults([]);
        setSearchError("");
        place(parseFloat(item.lat), parseFloat(item.lon), {
            zoom: PIN_ZOOM,
            address: shortAddress(item.display_name),
        });
    };

    const locateMe = () => {
        if (!navigator.geolocation) {
            setGeoError("Your browser doesn't support location. Please search or tap on the map.");
            return;
        }
        setLocating(true);
        setGeoError("");
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocating(false);
                place(pos.coords.latitude, pos.coords.longitude, { zoom: PIN_ZOOM });
            },
            (err) => {
                setLocating(false);
                setGeoError(
                    err && err.code === 1
                        ? "Location permission was denied. You can search or tap on the map instead."
                        : "Couldn't get your current location. Try searching or tapping on the map."
                );
            },
            { enableHighAccuracy: true, timeout: 12000 }
        );
    };

    const recenter = () => {
        const map = mapRef.current;
        if (map && hasPin) map.flyTo([lat, lng], PIN_ZOOM, { duration: 0.7 });
    };

    const clearPin = () => {
        revId.current++;
        setAddress("");
        setAddrLoading(false);
        if (onChangeRef.current) onChangeRef.current(null, null);
    };

    // ---- UI -----------------------------------------------------------------

    const outside = hasPin && !insideRatnagiri(lat, lng);

    return (
        <div className="relative z-0 isolate space-y-2.5">

            <style>{`
                .lp-pin { background: transparent; border: 0; }
                .lp-pin-drop {
                    animation: lp-drop 0.5s cubic-bezier(0.22, 1.2, 0.36, 1) both;
                    filter: drop-shadow(0 3px 3px rgba(0,0,0,0.35));
                }
                @keyframes lp-drop {
                    0%   { transform: translateY(-38px); opacity: 0; }
                    60%  { opacity: 1; }
                    100% { transform: translateY(0); opacity: 1; }
                }
                .lp-pin-ring {
                    position: absolute; left: 50%; top: 48px;
                    width: 14px; height: 14px; margin: -7px 0 0 -7px;
                    border-radius: 9999px; background: rgba(234, 88, 12, 0.35);
                    opacity: 0; pointer-events: none;
                    animation: lp-ring 1.4s ease-out 0.3s 2;
                }
                @keyframes lp-ring {
                    0%   { transform: scale(0.4); opacity: 0.9; }
                    100% { transform: scale(3.4); opacity: 0; }
                }
                @keyframes lp-pop {
                    0%   { opacity: 0; transform: scale(0.6); }
                    100% { opacity: 1; transform: scale(1); }
                }
                .lp-pop { animation: lp-pop 0.25s ease-out; }
                @keyframes lp-toast {
                    0%   { opacity: 0; transform: translate(-50%, -8px); }
                    12%  { opacity: 1; transform: translate(-50%, 0); }
                    85%  { opacity: 1; transform: translate(-50%, 0); }
                    100% { opacity: 0; transform: translate(-50%, -8px); }
                }
                .lp-toast { animation: lp-toast 2.4s ease-out both; }
            `}</style>

            {/* 1. Search + current location */}
            <div className="relative">
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <span
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm"
                            aria-hidden="true"
                        >
                            🔍
                        </span>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                if (searchError) setSearchError("");
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault(); // don't submit the registration form
                                    runSearch();
                                } else if (e.key === "Escape") {
                                    setResults([]);
                                }
                            }}
                            placeholder="Search your village or place, e.g. Ganpatipule"
                            className="w-full pl-9 pr-8 py-2 text-sm border border-slate-300 rounded-md focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                            aria-label="Search for a village or place"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery("");
                                    setResults([]);
                                    setSearchError("");
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-lg leading-none"
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={runSearch}
                        disabled={searching}
                        className="px-4 py-2 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-md transition-colors disabled:opacity-60"
                    >
                        {searching ? "Searching…" : "Search"}
                    </button>
                </div>

                {results.length > 0 && (
                    <ul className="absolute left-0 right-0 top-full mt-1 z-[1100] max-h-60 overflow-auto rounded-md border border-slate-200 bg-white shadow-lg">
                        {results.map((item, i) => {
                            const parts = String(item.display_name).split(",");
                            return (
                                <li key={`${item.place_id}-${i}`}>
                                    <button
                                        type="button"
                                        onClick={() => pickResult(item)}
                                        className="flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-orange-50 border-b border-slate-100 last:border-b-0"
                                    >
                                        <span className="mt-0.5 text-sm" aria-hidden="true">📍</span>
                                        <span className="min-w-0">
                                            <span className="block text-sm font-semibold text-slate-800 truncate">
                                                {item.name || parts[0]}
                                            </span>
                                            <span className="block text-[11px] text-slate-500 truncate">
                                                {parts.slice(1, 4).join(",").trim()}
                                            </span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}

                {searchError && (
                    <p className="mt-1.5 text-[11px] font-semibold text-red-600">{searchError}</p>
                )}

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <button
                        type="button"
                        onClick={locateMe}
                        disabled={locating}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 hover:text-orange-800 disabled:opacity-60"
                    >
                        <span aria-hidden="true">◎</span>
                        {locating ? "Finding your location…" : "Use my current location"}
                    </button>
                    {geoError && <span className="text-[11px] font-semibold text-red-600">{geoError}</span>}
                </div>
            </div>

            {/* 2. Clear status: selected or not */}
            <div role="status" aria-live="polite">
                {!hasPin ? (
                    <div className="flex items-start gap-2.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2">
                        <span className="mt-0.5 text-base leading-none" aria-hidden="true">📍</span>
                        <div>
                            <p className="text-xs font-bold text-amber-800">Location not selected yet</p>
                            <p className="mt-0.5 text-[11px] text-amber-700">
                                Search your village above, use your current location, or tap the exact spot on the map to drop a pin.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-md border border-green-300 bg-green-50 px-3 py-2">
                        <div className="flex items-start gap-2.5">
                            <span className="lp-pop mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600 text-[11px] font-bold text-white">
                                ✓
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-green-800">Location selected</p>
                                <p className="mt-0.5 break-words text-[11px] text-green-700">
                                    {addrLoading ? "Finding place name…" : address || "Your pin is set on the map."}
                                </p>
                                <p className="mt-0.5 font-mono text-[10px] text-green-700/70">
                                    {lat.toFixed(5)}, {lng.toFixed(5)}
                                </p>
                            </div>
                            <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={recenter}
                                    className="rounded-md border border-green-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-green-800 hover:bg-green-100"
                                >
                                    Zoom to pin
                                </button>
                                <button
                                    type="button"
                                    onClick={clearPin}
                                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                        <p className="mt-1.5 text-[11px] text-green-700">
                            Not exact? Drag the pin, or tap a different spot on the map to move it.
                        </p>
                        {outside && (
                            <p className="mt-1.5 text-[11px] font-semibold text-amber-700">
                                ⚠ This pin looks outside Ratnagiri district. Please double-check the location.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* 3. Map */}
            <div
                className={`relative overflow-hidden rounded-lg border-2 transition-colors ${
                    hasPin ? "border-green-500" : "border-slate-300"
                }`}
            >
                <div ref={mapEl} className="h-[340px] w-full sm:h-[400px]" />

                {/* Map / Satellite toggle */}
                <div className="absolute right-2 top-2 z-[1000] inline-flex overflow-hidden rounded-md border border-slate-300 bg-white text-[11px] font-semibold shadow">
                    {[
                        ["street", "Map"],
                        ["satellite", "Satellite"],
                    ].map(([key, label]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setMapStyle(key)}
                            className={`px-3 py-1.5 transition-colors ${
                                mapStyle === key
                                    ? "bg-orange-600 text-white"
                                    : "bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                            aria-pressed={mapStyle === key}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Hint while nothing is selected */}
                {!hasPin && (
                    <div className="pointer-events-none absolute bottom-7 left-1/2 z-[1000] -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/85 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                        👆 Tap on the map to drop your pin
                    </div>
                )}

                {/* While dragging */}
                {dragging && (
                    <div className="pointer-events-none absolute bottom-7 left-1/2 z-[1000] -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/85 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                        Release to set the location
                    </div>
                )}

                {/* Confirmation toast */}
                {justPlaced && (
                    <div
                        key={`${lat}-${lng}`}
                        className="lp-toast pointer-events-none absolute left-1/2 top-3 z-[1000] inline-flex items-center gap-1.5 rounded-full bg-green-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg"
                    >
                        <span aria-hidden="true">✓</span> Location pinned
                    </div>
                )}
            </div>

        </div>
    );
}