export type ControlId = "friends" | "pieces";
export type OutputId = "portions" | "remainder" | "status" | "summary";
export type ComponentSlug = "snack-split";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
