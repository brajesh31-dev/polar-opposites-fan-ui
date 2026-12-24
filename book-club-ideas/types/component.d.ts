export type ControlId = "add" | "idea";
export type OutputId = "ideas" | "status" | "summary";
export type ComponentSlug = "book-club-ideas";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
