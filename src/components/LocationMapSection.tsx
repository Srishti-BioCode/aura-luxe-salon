import {useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {Clock, ExternalLink, MapPin} from 'lucide-react';
import {STUDIO_LOCATION} from '../data/salonData.ts';

interface LocationMapSectionProps {
  onBookVisit: () => void;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

function StudioMarkerAndWindow({onBookVisit}: {onBookVisit: () => void}) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={STUDIO_LOCATION.coordinates}
        title={STUDIO_LOCATION.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#171513"
          borderColor="#6B4F35"
          glyphColor="#FAF9F7"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker ? (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#1C1917]">
            <p className="font-display text-lg font-semibold leading-snug">
              {STUDIO_LOCATION.name}
            </p>
            <p className="mt-0.5 text-xs text-[#57534E]">
              {STUDIO_LOCATION.addressLine1}
              <br />
              {STUDIO_LOCATION.addressLine2}
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-xs font-medium">
              <button
                type="button"
                onClick={onBookVisit}
                className="text-[#6B4F35] underline underline-offset-2 hover:text-[#1C1917]"
              >
                Book Visit
              </button>
              <a
                href={STUDIO_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1C1917] underline underline-offset-2 hover:text-[#6B4F35]"
              >
                Directions
              </a>
            </div>
          </div>
        </InfoWindow>
      ) : null}
    </>
  );
}

function StudioMapCanvas({onBookVisit}: {onBookVisit: () => void}) {
  const status = useApiLoadingStatus();

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-lg bg-[#F1EFEA] p-8 text-center">
        <MapPin className="mb-3 h-7 w-7 stroke-[1.5] text-[#6B4F35]" />
        <p className="font-display text-2xl font-medium text-[#1C1917]">
          Interactive map unavailable
        </p>
        <p className="mt-2 max-w-sm text-sm text-[#57534E]">
          Unable to load Google Maps right now. You can open the studio location
          directly in Google Maps below.
        </p>
        <a
          href={STUDIO_LOCATION.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#171513] px-5 py-2.5 text-sm font-medium text-[#FAF9F7] transition-colors hover:bg-[#312B27]"
        >
          Open in Google Maps
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={STUDIO_LOCATION.coordinates}
      defaultZoom={15}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-full w-full"
    >
      <StudioMarkerAndWindow onBookVisit={onBookVisit} />
    </GoogleMap>
  );
}

export function LocationMapSection({onBookVisit}: LocationMapSectionProps) {
  return (
    <section
      id="location"
      className="border-t border-[#E2D8C9] bg-[#F4EEE4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.92fr_1.28fr] lg:gap-10">
          {/* Studio Information Card */}
          <div className="luxury-card-shadow flex flex-col justify-between rounded-2xl border border-[#E2D8C9] bg-white p-7 sm:p-9">
            <div>
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7A5C36] uppercase">
                <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
                <span>{STUDIO_LOCATION.label}</span>
              </div>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#1C1815] [text-wrap:balance]">
                Visit the Studio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
                Located in the heart of Connaught Place with step-free ground
                entry and private valet drop-off for bridal parties.
              </p>

              <div className="mt-7 space-y-6 border-t border-[#E2D8C9] pt-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4EEE4] text-[#7A5C36]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-medium text-[#1C1815]">
                      {STUDIO_LOCATION.addressLine1}
                    </p>
                    <p className="text-[#5C534A]">
                      {STUDIO_LOCATION.addressLine2}
                    </p>
                    <p className="mt-1 text-xs text-[#7A5C36]">
                      {STUDIO_LOCATION.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4EEE4] text-[#7A5C36]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <dl className="w-full space-y-2 text-sm">
                    {STUDIO_LOCATION.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-[#5C534A]">{row.days}</dt>
                        <dd className="font-medium text-[#1C1815] tabular-nums">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E2D8C9] pt-6">
              <button
                type="button"
                onClick={onBookVisit}
                className="h-11 whitespace-nowrap rounded-lg bg-[#1B1714] px-6 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#332B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C36]"
              >
                Book Appointment
              </button>
              <a
                href={STUDIO_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-[#D4C7B4] bg-[#FAF7F2] px-5 text-sm font-medium text-[#1C1815] transition-colors hover:border-[#7A5C36] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C36]"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5 text-[#7A5C36]" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map inside matted luxury frame */}
          <div className="luxury-card-shadow h-[400px] overflow-hidden rounded-2xl border border-[#E2D8C9] bg-white p-2 lg:h-full lg:min-h-[470px]">
            <div className="h-full w-full overflow-hidden rounded-xl bg-[#EAE2D6]">
              {MAPS_API_KEY ? (
                <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
                  <StudioMapCanvas onBookVisit={onBookVisit} />
                </APIProvider>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <MapPin className="mb-3 h-7 w-7 stroke-[1.5] text-[#7A5C36]" />
                  <p className="font-display text-2xl font-medium text-[#1C1815]">
                    Map key pending
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-[#5C534A]">
                    Connect a Google Maps API key to preview the live
                    interactive pin, or open directions directly in Google Maps.
                  </p>
                  <a
                    href={STUDIO_LOCATION.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B1714] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#332B24]"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
