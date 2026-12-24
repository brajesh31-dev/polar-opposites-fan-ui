export type ControlId = "clear" | "next" | "save";
export type OutputId = "prompt" | "saved" | "status" | "summary";
export type ComponentSlug = "talk-topic-deck";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
