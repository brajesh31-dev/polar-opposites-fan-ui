export type ControlId = "columns" | "count";
export type OutputId = "columns-view" | "summary";
export type ComponentSlug = "reading-column-balance";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
