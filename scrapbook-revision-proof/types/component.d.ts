export type ControlId = "after" | "before" | "reset";
export type OutputId = "diff" | "summary";
export type ComponentSlug = "scrapbook-revision-proof";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
