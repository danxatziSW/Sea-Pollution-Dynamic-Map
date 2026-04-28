import React, { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import stationData from '../data/stations';
import '../leaflet-icon-fix';

const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

const groupNearbyStations = (stations, threshold = 0.1) => {
    const grouped = [];
    const used = new Set();

    stations.forEach((station, index) => {
        if (used.has(index)) return;

        const group = [station];
        used.add(index);

        for (let i = index + 1; i < stations.length; i++) {
            if (!used.has(i)) {
                const other = stations[i];
                if (getDistance(station.lat, station.lng, other.lat, other.lng) < threshold) {
                    group.push(other);
                    used.add(i);
                }
            }
        }

        grouped.push(group);
    });

    return grouped;
};

const MapWithHeatmap = () => {
    const map = useMap();

    useEffect(() => {
        const markerGroup = L.layerGroup().addTo(map);
        let heatLayer;

        const grouped = groupNearbyStations(stationData);

        const generateHeatPoints = (zoom) => {
            let pollutionMultiplier = 1;
            if (zoom >= 19) {
                pollutionMultiplier = 3;
            } else if (zoom >= 18) {
                pollutionMultiplier = 2.5;
            } else if (zoom >= 17) {
                pollutionMultiplier = 2;
            } else if (zoom >= 16) {
                pollutionMultiplier = 1.5;
            } else if (zoom >= 15) {
                pollutionMultiplier = 1.2;
            } else {
                pollutionMultiplier = 1;
            }

            return grouped.map(group => {
                const avgLat = group.reduce((sum, s) => sum + s.lat, 0) / group.length;
                const avgLng = group.reduce((sum, s) => sum + s.lng, 0) / group.length;
                let avgPollution = group.reduce((sum, s) => sum + s.pollution, 0) / group.length;

                avgPollution = Math.min(1, avgPollution * pollutionMultiplier);

                return [avgLat, avgLng, avgPollution];
            });
        };

        const createHeatLayer = (zoom) => {
            if (heatLayer) {
                map.removeLayer(heatLayer);
            }
            const heatPoints = generateHeatPoints(zoom);

            heatLayer = L.heatLayer(heatPoints, {
                radius: 40,
                blur: 25,
                maxZoom: 17,
                minOpacity: 0.4,
                gradient: {
                    0.1: 'blue',
                    0.3: 'cyan',
                    0.5: 'lime',
                    0.7: 'yellow',
                    0.9: 'orange',
                    1.0: 'red',
                },
            }).addTo(map);
        };

        createHeatLayer(map.getZoom());

        stationData.forEach(station => {
            const markerColor = station.pollution > 0.5 ? 'red' : 'green';

            const marker = L.circleMarker([station.lat, station.lng], {
                radius: 4,
                fillColor: markerColor,
                color: '#fff',
                weight: 1,
                opacity: 0.6,
                fillOpacity: 0.6,
            });

            marker.bindTooltip(`${station.name} - Pollution: ${station.pollution}`, {
                direction: 'top',
                permanent: false,
            });

            marker.addTo(markerGroup);
        });

        const handleZoom = () => {
            const zoom = map.getZoom();
            createHeatLayer(zoom);
        };

        map.on('zoomend', handleZoom);

        return () => {
            map.off('zoomend', handleZoom);
            map.removeLayer(markerGroup);
            if (heatLayer) {
                map.removeLayer(heatLayer);
            }
        };
    }, [map]);

    return null;
};


const MapComponent = () => {
    return (
        <div>
            <MapContainer
                style={{ height: '100vh', width: '100%' }}
                center={[40.655167129678354, 22.80591688806874]}
                zoom={15}
                scrollWheelZoom={true}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                <MapWithHeatmap />
            </MapContainer>
        </div>
    );
};

export default MapComponent;
