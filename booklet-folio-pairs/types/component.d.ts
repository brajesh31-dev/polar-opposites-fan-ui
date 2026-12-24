export type ControlId = "pages";
export type OutputId = "sheets" | "summary";
export type ComponentSlug = "booklet-folio-pairs";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
