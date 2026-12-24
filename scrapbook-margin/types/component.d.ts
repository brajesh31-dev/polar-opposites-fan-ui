export type ControlId = "x" | "y";
export type OutputId = "inside" | "sheet" | "status" | "summary";
export type ComponentSlug = "scrapbook-margin";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
