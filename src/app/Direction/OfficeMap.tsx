'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { office } from './office';

// The SDK invokes this callback once both the script and its map API are ready.
declare global {
    interface Window {
        ecgmMapsReady?: () => void;
        navermap_authFailure?: () => void;
    }
}

function showOfficeMap(container: HTMLDivElement | null) {
    if (!container) return;

    const position = new naver.maps.LatLng(37.547864975381145, 126.64354911755525);
    const map = new naver.maps.Map(container, {
        center: position.destinationPoint(0, 50),
        zoom: 17,
        scaleControl: true,
        zoomControl: true,
        mapTypeControl: true,
    });
    const marker = new naver.maps.Marker({ map, position, title: office.name });
    const info = new naver.maps.InfoWindow({
        content: `<div class="iw_inner"><strong>${office.name}</strong>
            <p>${office.address}<br>전화 ${office.phone} · 팩스 ${office.fax}</p>
            <a href="${office.mapUrl}" target="_blank" rel="noreferrer">네이버 지도에서 길찾기</a></div>`,
    });
    info.open(map, marker);
    const clickListener = naver.maps.Event.addListener(marker, 'click', () => {
        if (info.getMap()) info.close();
        else info.open(map, marker);
    });

    return () => {
        naver.maps.Event.removeListener(clickListener);
        info.close();
        marker.setMap(null);
        map.destroy();
    };
}

export default function OfficeMap({ clientId }: { clientId: string }) {
    const [ready, setReady] = useState(false);
    const [unavailable, setUnavailable] = useState(false);

    useEffect(() => {
        window.ecgmMapsReady = () => setReady(true);
        window.navermap_authFailure = () => setUnavailable(true);
        return () => {
            // The script may finish after the visitor leaves this page.
            window.ecgmMapsReady = () => {};
            delete window.navermap_authFailure;
        };
    }, []);

    return (
        <>
            <Script
                id="naver-maps"
                src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(clientId)}&callback=ecgmMapsReady`}
                onError={() => setUnavailable(true)}
                onReady={() => {
                    // Next reuses a previously loaded script on client-side navigation.
                    if (typeof naver !== 'undefined' && typeof naver.maps?.Map === 'function') setReady(true);
                }}
            />
            {ready && !unavailable && <div id="map" ref={showOfficeMap} role="region" aria-label="억조종합기계 위치" />}
        </>
    );
}
