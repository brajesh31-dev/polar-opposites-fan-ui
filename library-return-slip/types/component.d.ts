export type ControlId = "days" | "start";
export type OutputId = "due" | "status" | "summary";
export type ComponentSlug = "library-return-slip";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
