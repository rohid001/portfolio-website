// Daftar skill per kelompok: dipakai di bagian Skills (Fase 3).
// Mulai Fase 9 isinya disimpan di content/skills.json dan diedit lewat dashboard /keystatic.
import data from "../../content/skills.json" with { type: "json" };
import { text, textList, type JsonText } from "../lib/content-json.ts";
import type { SkillGroup } from "../types/content";

type SkillsFile = { groups?: { name?: JsonText, skills?: JsonText[] }[] };

const file: SkillsFile = data;

export const skillGroups: SkillGroup[] = (file.groups ?? []).map((group) => ({
    name: text(group.name),
    skills: textList(group.skills),
}));