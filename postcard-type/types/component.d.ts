export type ControlId = "align" | "size" | "text";
export type OutputId = "postcard" | "status" | "summary";
export type ComponentSlug = "postcard-type";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
