import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const stableId = /^[a-z0-9_]+$/;
const supportedEffectKinds = new Set([
  "grant_resource",
  "lose_resource",
  "gain_legacy_points",
  "composite",
  "peek_tiles",
  "draw_cards",
  "modify_power"
]);

const file = resolve(process.argv[2] ?? "content/core/core.content.json");
const content = JSON.parse(readFileSync(file, "utf8"));
const errors = [];

function require(condition, message) {
  if (!condition) errors.push(message);
}

function validateMap(name, value) {
  require(value && typeof value === "object" && !Array.isArray(value), `${name} must be an object.`);
  for (const key of Object.keys(value ?? {})) {
    require(stableId.test(key), `${name}.${key} must use stable id format [a-z0-9_]+.`);
  }
}

function has(map, key) {
  return Object.prototype.hasOwnProperty.call(map ?? {}, key);
}

function validateEffectRefs(scope, refs) {
  for (const effectId of refs ?? []) {
    require(has(content.effects, effectId), `${scope} references unknown effect '${effectId}'.`);
  }
}

function validateResourceAmounts(scope, amounts) {
  for (const item of amounts ?? []) {
    require(has(content.resources, item.resource), `${scope} references unknown resource '${item.resource}'.`);
    require(Number.isInteger(item.amount) && item.amount >= 0, `${scope} amount for '${item.resource}' must be >= 0.`);
  }
}

require(content.schemaVersion, "schemaVersion is required.");
require(content.contentVersion, "contentVersion is required.");
require(content.rules, "rules is required.");
require(Number.isInteger(content.rules?.turnSeconds) && content.rules.turnSeconds > 0, "rules.turnSeconds must be positive.");
require(has(content.tiles, content.rules?.startingTileId), `starting tile '${content.rules?.startingTileId}' does not exist.`);

for (const mapName of ["resources", "effects", "tiles", "trainers", "karmany", "beasts", "equipment", "cards", "decks"]) {
  validateMap(mapName, content[mapName]);
}

for (const [id, effect] of Object.entries(content.effects ?? {})) {
  require(supportedEffectKinds.has(effect.kind), `effect '${id}' has unsupported kind '${effect.kind}'.`);
  if (effect.resource) {
    require(has(content.resources, effect.resource), `effect '${id}' references unknown resource '${effect.resource}'.`);
  }

  if (effect.kind === "draw_cards") {
    require(effect.deck, `effect '${id}' requires deck.`);
    require(has(content.decks, effect.deck), `effect '${id}' references unknown deck '${effect.deck}'.`);
    require(Number.isInteger(effect.count) && effect.count > 0, `effect '${id}' count must be > 0.`);
  }

  validateEffectRefs(`effect '${id}' effects`, effect.effects);
}

for (const [id, tile] of Object.entries(content.tiles ?? {})) {
  require(tile.name, `tile '${id}' requires name.`);
  validateEffectRefs(`tile '${id}' exploreEffects`, tile.exploreEffects);
  validateEffectRefs(`tile '${id}' routeEffects`, tile.routeEffects);
}

for (const [id, trainer] of Object.entries(content.trainers ?? {})) {
  require(trainer.name, `trainer '${id}' requires name.`);
  validateEffectRefs(`trainer '${id}' passiveEffects`, trainer.passiveEffects);
  validateEffectRefs(`trainer '${id}' activeEffects`, trainer.activeEffects);
  validateEffectRefs(`trainer '${id}' startEffects`, trainer.startEffects);
}

for (const [id, karmany] of Object.entries(content.karmany ?? {})) {
  require(karmany.name, `karmany '${id}' requires name.`);
  require(Number.isInteger(karmany.power) && karmany.power >= 0, `karmany '${id}' power must be >= 0.`);
  validateEffectRefs(`karmany '${id}' abilityEffects`, karmany.abilityEffects);
}

for (const [id, beast] of Object.entries(content.beasts ?? {})) {
  require(beast.name, `beast '${id}' requires name.`);
  require(Number.isInteger(beast.defense) && beast.defense >= 0, `beast '${id}' defense must be >= 0.`);
  validateResourceAmounts(`beast '${id}' resourceRewards`, beast.resourceRewards);
  validateEffectRefs(`beast '${id}' defeatEffects`, beast.defeatEffects);
  validateEffectRefs(`beast '${id}' staticEffects`, beast.staticEffects);
}

for (const [id, equipment] of Object.entries(content.equipment ?? {})) {
  require(equipment.name, `equipment '${id}' requires name.`);
  validateResourceAmounts(`equipment '${id}' cost`, equipment.cost);
  validateEffectRefs(`equipment '${id}' effects`, equipment.effects);
}

for (const [id, card] of Object.entries(content.cards ?? {})) {
  require(card.name, `card '${id}' requires name.`);
  require(Number.isInteger(card.power) && card.power >= 0, `card '${id}' power must be >= 0.`);
  validateEffectRefs(`card '${id}' effects`, card.effects);
}

for (const [id, deck] of Object.entries(content.decks ?? {})) {
  require(deck.name, `deck '${id}' requires name.`);
  require(Array.isArray(deck.cards) && deck.cards.length > 0, `deck '${id}' must include cards.`);
  for (const cardId of deck.cards ?? []) {
    require(has(content.cards, cardId), `deck '${id}' references unknown card '${cardId}'.`);
  }
}

if (errors.length > 0) {
  console.error(`Content validation failed for ${file}`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Content validation passed: ${file}`);
