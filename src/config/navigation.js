import rawGroups from './navigation.json';
import screenSpecs from './screenSpecs.json';
const byId = Object.fromEntries(screenSpecs.map((screen) => [screen.id, screen]));
export const navigationGroups = Object.entries(rawGroups).map(([label, ids]) => ({
  label,
  items: ids.map((id) => byId[id]).filter(Boolean),
}));
export const screenById = byId;
