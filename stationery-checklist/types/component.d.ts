export type ControlId = "add" | "item" | "reset";
export type OutputId = "list" | "progress" | "status" | "summary";
export type ComponentSlug = "stationery-checklist";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
