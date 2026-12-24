export type ControlId = "agreeA" | "agreeB" | "choice" | "confirm" | "undo";
export type OutputId = "overlap" | "status" | "summary" | "voices";
export type ComponentSlug = "two-voices-planner";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
