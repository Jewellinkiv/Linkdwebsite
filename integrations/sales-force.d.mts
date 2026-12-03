export function withSalesForce<T extends (request: Request) => Promise<Response>>(handler:T,options:{brand:string;form:string|((data:Record<string,unknown>)=>string);page:string;getEnv:()=>Promise<Record<string,string|undefined>>}):T;
export function normalizeIntake(data: Record<string, unknown>, options: {brand: string; form: string | ((data: Record<string, unknown>) => string); page?: string}): Record<string, unknown>;
export function deliverIntake(env: Record<string, string | undefined>, brand: string, payload: Record<string, unknown>, send?: typeof fetch): Promise<{enabled: boolean}>;
