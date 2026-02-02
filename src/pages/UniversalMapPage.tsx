import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Navigation, Info, Zap, Battery, Clock, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data for Charging Stations
const STATIONS = [
    {
        id: 1,
        name: "Kaayoo Superhub - Berlin Mitte",
        address: "Alexanderplatz 1, 10178 Berlin",
        lat: 52.521918,
        lng: 13.413215,
        available: 8,
        total: 12,
        power: "350kW",
        type: "Ultra-Fast",
        status: "Available"
    },
    {
        id: 2,
        name: "Kaayoo Station - Potsdamer Platz",
        address: "Potsdamer Platz 10, 10785 Berlin",
        lat: 52.509648,
        lng: 13.375935,
        available: 2,
        total: 6,
        power: "150kW",
        type: "Fast",
        status: "Busy"
    },
    {
        id: 3,
        name: "Kaayoo City Charge - Kreuzberg",
        address: "Oranienstraße 25, 10999 Berlin",
        lat: 52.500556,
        lng: 13.419444,
        available: 4,
        total: 4,
        power: "50kW",
        type: "Standard",
        status: "Available"
    },
    {
        id: 4,
        name: "Kaayoo Green Park - Tiergarten",
        address: "Straße des 17. Juni, 10557 Berlin",
        lat: 52.5145,
        lng: 13.3501,
        available: 0,
        total: 8,
        power: "350kW",
        type: "Ultra-Fast",
        status: "Full"
    },
    {
        id: 5,
        name: "Kaayoo WestHub - Kurfürstendamm",
        address: "Kurfürstendamm 20, 10719 Berlin",
        lat: 52.5038,
        lng: 13.3315,
        available: 5,
        total: 10,
        power: "150kW",
        type: "Fast",
        status: "Available"
    }
];

const UniversalMapPage = () => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<any>(null);
    const markersRef = useRef<any[]>([]);
    const [selectedStation, setSelectedStation] = useState<any>(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        if (!mapRef.current || mapInstance.current) return;

        // Initialize Map
        const L = (window as any).L;
        if (!L) {
            console.error("Leaflet not loaded");
            return;
        }

        const map = L.map(mapRef.current, {
            zoomControl: false,
            center: [52.520008, 13.404954], // Berlin Center
            zoom: 13
        });

        // Add Dark Mode Tile Layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        mapInstance.current = map;

        // Add Custom Markers
        addMarkers(map, STATIONS, L);

        return () => {
            map.remove();
            mapInstance.current = null;
        };
    }, []);

    // Filter stations based on search
    const filteredStations = STATIONS.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const addMarkers = (map: any, stations: any[], L: any) => {
        // Clear existing
        markersRef.current.forEach(m => m.remove());
        markersRef.current = [];

        // Define Icons
        const createIcon = (color: string) => L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.3);"></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });

        stations.forEach(station => {
            const color = station.status === 'Available' ? '#10B981' : (station.status === 'Busy' ? '#F59E0B' : '#EF4444');
            const marker = L.marker([station.lat, station.lng], { icon: createIcon(color) })
                .addTo(map)
                .on('click', () => {
                    handleStationSelect(station);
                });

            markersRef.current.push(marker);
        });
    };

    const handleStationSelect = (station: any) => {
        setSelectedStation(station);
        if (mapInstance.current) {
            mapInstance.current.flyTo([station.lat, station.lng], 15, {
                duration: 1.5,
                easeLinearity: 0.25
            });
        }
    };

    return (
        <div className="relative w-full h-screen overflow-hidden pt-20"> {/* pt-20 to clear fixed navbar if needed, but layout handles it */}

            {/* Map Container */}
            <div ref={mapRef} className="w-full h-full z-0" style={{ minHeight: 'calc(100vh - 80px)' }} />

            {/* Sidebar / Overlay */}
            <div className="absolute top-24 left-4 md:left-8 z-[1000] w-full max-w-sm pointer-events-none">
                <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl overflow-hidden border border-white/50 pointer-events-auto max-h-[85vh] flex flex-col">

                    {/* Header/Search */}
                    <div className="p-6 pb-4 border-b border-slate-100">
                        <div className="flex items-center gap-4 mb-4">
                            <Link to="/solutions" className="p-2 -ml-2 rounded-full hover:bg-slate-100/80 transition-colors group" title="Back to Solutions">
                                <ArrowLeft className="w-6 h-6 text-slate-400 group-hover:text-slate-900 transition-colors" />
                            </Link>
                            <h2 className="text-2xl font-display font-bold text-slate-900">Find a Charger</h2>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-slate-100 border-none rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-green-500 transition-all font-medium"
                            />
                        </div>
                    </div>

                    {/* Stations List */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                        {filteredStations.map(station => (
                            <div
                                key={station.id}
                                onClick={() => handleStationSelect(station)}
                                className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${selectedStation?.id === station.id ? 'bg-green-50 border-green-500 ring-1 ring-green-500' : 'bg-white border-slate-100 hover:border-green-200 hover:shadow-md'}`}
                            >
                                <div className="flexjustify-between items-start mb-2">
                                    <h3 className="font-bold text-slate-900 leading-tight">{station.name}</h3>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${station.status === 'Available' ? 'bg-green-100 text-green-700' :
                                        station.status === 'Busy' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {station.status}
                                    </span>
                                </div>
                                <div className="flex items-center text-xs text-slate-500 mb-3">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    {station.address}
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-lg">
                                        <Zap className="w-3 h-3 mr-1 text-green-500" />
                                        {station.power}
                                    </div>
                                    <div className="flex items-center text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded-lg">
                                        <Battery className="w-3 h-3 mr-1 text-blue-500" />
                                        {station.available}/{station.total} Plugs
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Selected Station Detail - Mobile Bottom Sheet or Desktop Float */}
            {selectedStation && (
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="absolute bottom-8 left-4 right-4 md:left-auto md:right-8 md:w-96 z-[1000] pointer-events-none"
                >
                    <div className="bg-slate-900/90 backdrop-blur-xl rounded-[2rem] p-6 text-white shadow-2xl border border-white/10 pointer-events-auto">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-display font-bold mb-1">{selectedStation.name}</h3>
                                <p className="text-slate-400 text-sm flex items-center">
                                    <Navigation className="w-3 h-3 mr-1" /> 1.2 km away
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedStation(null)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <div className="rotate-45 text-2xl leading-none">+</div>
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                                <Zap className="w-6 h-6 text-green-400 mb-2" />
                                <div className="text-xl font-bold">{selectedStation.power}</div>
                                <div className="text-xs text-slate-400 uppercase tracking-wider">Max Speed</div>
                            </div>
                            <div className="bg-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                                <Info className="w-6 h-6 text-blue-400 mb-2" />
                                <div className="text-xl font-bold">{selectedStation.type}</div>
                                <div className="text-xs text-slate-400 uppercase tracking-wider">Type</div>
                            </div>
                        </div>

                        <button className="w-full py-4 bg-green-500 hover:bg-green-400 text-slate-900 font-bold rounded-xl transition-all shadow-lg transform active:scale-95 uppercase tracking-widest flex items-center justify-center gap-2">
                            <Navigation className="w-5 h-5" />
                            Start Navigation
                        </button>
                    </div>
                </motion.div>
            )}

        </div>
    );
};

export default UniversalMapPage;
