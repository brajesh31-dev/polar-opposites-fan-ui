export type ControlId = "sticker" | "undo";
export type OutputId = "album" | "status" | "summary";
export type ComponentSlug = "sticker-album";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
