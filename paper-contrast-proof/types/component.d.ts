export type ControlId = "ink" | "paper" | "swap";
export type OutputId = "detail" | "sample" | "summary";
export type ComponentSlug = "paper-contrast-proof";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
