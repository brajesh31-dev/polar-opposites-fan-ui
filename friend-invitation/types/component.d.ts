export type ControlId = "activity" | "export" | "message" | "time";
export type OutputId = "invite" | "status" | "summary";
export type ComponentSlug = "friend-invitation";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
