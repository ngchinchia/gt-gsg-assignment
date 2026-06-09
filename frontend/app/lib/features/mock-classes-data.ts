import { faker } from "@faker-js/faker";

export const ClassLevel = {
  Primary1: "Primary 1",
  Primary2: "Primary 2",
  Primary3: "Primary 3",
  Primary4: "Primary 4",
  Primary5: "Primary 5",
  Primary6: "Primary 6",
} as const;

export type ClassLevelType = (typeof ClassLevel)[keyof typeof ClassLevel];

export interface SchoolClass {
  id: string;
  level: ClassLevelType;
  name: string;
  formTeacherName: string;
}

const levels = Object.values(ClassLevel);

export function generateMockClasses(count: number = 20): SchoolClass[] {
  if (count === 0) return [];
  return Array.from({ length: count }, () => {
    const level = faker.helpers.arrayElement(levels);

    const levelNumber = Number(level.replace("Primary ", ""));

    const section = faker.helpers.arrayElement(["A", "B", "C", "D", "E"]);

    return {
      id: faker.string.uuid(),
      level,
      name: `Class ${levelNumber}${section}`,
      formTeacherName: faker.person.fullName(),
    };
  });
}

export const classInfo: SchoolClass[] = generateMockClasses(0);
