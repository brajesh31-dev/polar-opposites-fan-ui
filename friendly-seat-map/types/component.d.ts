export type ControlId = "reset" | "rows";
export type OutputId = "seats" | "status" | "summary";
export type ComponentSlug = "friendly-seat-map";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
