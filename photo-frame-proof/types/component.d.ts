export type ControlId = "color" | "width";
export type OutputId = "frame" | "status" | "summary";
export type ComponentSlug = "photo-frame-proof";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
