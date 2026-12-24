export type ControlId = "a" | "b" | "budget";
export type OutputId = "items" | "status" | "summary" | "total";
export type ComponentSlug = "supply-points";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
