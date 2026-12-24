export type ControlId = "ink" | "shape" | "text";
export type OutputId = "bubble" | "status" | "summary";
export type ComponentSlug = "comic-bubble";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
