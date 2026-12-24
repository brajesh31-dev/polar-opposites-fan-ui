export type ControlId = "add" | "name" | "time";
export type OutputId = "events" | "status" | "summary";
export type ComponentSlug = "festival-timetable";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
