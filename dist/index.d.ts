/**
 * Intentionally small Phase 1 contract foundation.
 * Add cross-MFE types here only once they are genuinely shared.
 */
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';
export interface Identifiable {
    id: string;
}
export interface Destination extends Identifiable {
    id: string;
    name: string;
    country?: string;
}
export interface DestinationSelectedEventDetail extends Destination {
}
export type NavigationSection = 'home' | 'destinations' | 'weather' | 'attractions' | 'itinerary' | 'profile' | 'trips';
export interface NavigationSelectedEventDetail {
    section: NavigationSection;
}
export interface WeatherUpdatedEventDetail {
    temperature: number;
    weatherCondition: string;
    weatherCode: number;
    isGoodForOutdoor: boolean;
}
export interface AttractionSelectedEventDetail {
    id: string;
    name: string;
    destinationId: string;
    category?: string;
}
//# sourceMappingURL=index.d.ts.map