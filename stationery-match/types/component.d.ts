export type ControlId = "a" | "b";
export type OutputId = "pair" | "status" | "summary";
export type ComponentSlug = "stationery-match";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
