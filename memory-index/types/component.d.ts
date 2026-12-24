export type ControlId = "add" | "date" | "title";
export type OutputId = "memories" | "status" | "summary";
export type ComponentSlug = "memory-index";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
