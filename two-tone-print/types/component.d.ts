export type ControlId = "a" | "angle" | "b";
export type OutputId = "code" | "status" | "summary" | "swatch";
export type ComponentSlug = "two-tone-print";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
