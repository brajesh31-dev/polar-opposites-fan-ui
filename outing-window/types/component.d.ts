export type ControlId = "a" | "b" | "c" | "d";
export type OutputId = "overlap" | "status" | "summary" | "windows";
export type ComponentSlug = "outing-window";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
