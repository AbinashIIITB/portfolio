import { projects, writings, otherWorks, stack } from '../data/index';
import type { Project, Writing, OtherWork, StackItem } from '../data/schema';

export function getProjects(): Project[] {
  return projects;
}

export function getWritings(): Writing[] {
  return writings;
}

export function getOtherWorks(): OtherWork[] {
  return otherWorks;
}

export function getStackByCategory(cat: StackItem['category']): StackItem[] {
  return stack.filter((item) => item.category === cat);
}

export function getAllStack(): StackItem[] {
  return stack;
}
