import { faker } from "@faker-js/faker";

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  workContact: string;
}

const subjects = [
  "English Language",
  "Mathematics",
  "Science",
  "Social Studies",
  "Mother Tongue",
  "Physical Education",
  "Art",
  "Music",
  "Character and Citizenship Education",
  "Information Technology",
];

export function generateMockTeachers(count: number = 20): Teacher[] {
  if (count === 0) return [];

  return Array.from({ length: count }, () => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
      id: faker.string.uuid(),
      name: `${firstName} ${lastName}`,
      subject: faker.helpers.arrayElement(subjects),
      email: faker.internet.email({
        firstName,
        lastName,
        provider: "gmail.com",
      }).toLowerCase(),
      workContact: `6${faker.string.numeric(3)} ${faker.string.numeric(4)}`,
    };
  });
}

export const teacherInfo: Teacher[] = generateMockTeachers(6);