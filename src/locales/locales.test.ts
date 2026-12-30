import { expect, it } from "vitest";
import { experiences, projects } from "../constants";
import en from "./en.json";
import es from "./es.json";

const keysOf = (value: object, prefix = ""): string[] =>
    Object.entries(value).flatMap(([key, child]) =>
        typeof child === "object" ? keysOf(child, `${prefix}${key}.`) : [`${prefix}${key}`]
    );

it("has the same keys in English and Spanish", () => {
    expect(keysOf(es).sort()).toEqual(keysOf(en).sort());
});

it("has copy for every project and experience", () => {
    for (const { slug } of projects) {
        expect(es.projects).toHaveProperty(`${slug}.highlights`);
    }
    for (const { slug } of experiences) expect(es.experiences).toHaveProperty(slug);
});
