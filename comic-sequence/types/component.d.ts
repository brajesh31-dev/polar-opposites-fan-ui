export type ControlId = "check" | "reset";
export type OutputId = "sequence" | "status" | "summary";
export type ComponentSlug = "comic-sequence";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
