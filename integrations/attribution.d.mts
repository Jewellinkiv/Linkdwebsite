export function campaignFields(value: unknown): Record<string, string>;
export function captureAttribution(url: string, storage?: Pick<Storage, 'getItem' | 'setItem'>): Record<string, string>;
export function getAttribution(): Record<string, string>;
