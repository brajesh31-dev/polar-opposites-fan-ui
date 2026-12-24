export type ControlId = "color" | "shape" | "text";
export type OutputId = "badge" | "status" | "summary";
export type ComponentSlug = "club-badge-maker";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
