export type ControlId = "clear" | "color";
export type OutputId = "status" | "summary" | "tiles";
export type ComponentSlug = "collage-tiles";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
