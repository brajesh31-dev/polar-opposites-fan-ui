export type ControlId = "add" | "name" | "remove";
export type OutputId = "active" | "status" | "summary" | "tabs";
export type ComponentSlug = "scrapbook-chapter-tabs";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
