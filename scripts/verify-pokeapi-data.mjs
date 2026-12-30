/**
 * Live PokéAPI Legality Verifier for PokéRoute Planner.
 *
 * Mathematically verifies against https://pokeapi.co/api/v2/ that:
 * 1. Every move listed in every preset team is actually learned by that Pokémon
 *    in that exact version_group (via level-up, machine, or tutor — NOT egg-only or illegal).
 * 2. Every HM Helper move in src/data/progression/hms.ts is actually learned by that Pokémon
 *    in that exact version_group.
 *
 * Usage:
 *   node scripts/verify-pokeapi-data.mjs [versionId ...]
 * Example:
 *   node scripts/verify-pokeapi-data.mjs
 *   node scripts/verify-pokeapi-data.mjs emerald platinum heartgold
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Use tsx/vite or parse TS cleanly via esbuild (bundled with Vite!)
import { build } from 'esbuild';

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'pokeapi-verifier');
fs.mkdirSync(CACHE_DIR, { recursive: true });

async function bundleAndImport(entryFile) {
  const outFile = path.join(CACHE_DIR, `${path.basename(entryFile, '.ts')}-${Date.now()}.mjs`);
  await build({
    entryPoints: [entryFile],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: outFile,
    logLevel: 'silent',
  });
  const mod = await import(pathToFileURL(outFile).href);
  fs.unlinkSync(outFile);
  return mod;
}

const memCache = new Map();
async function fetchPokemon(pokemonId) {
  if (memCache.has(pokemonId)) return memCache.get(pokemonId);
  const diskPath = path.join(CACHE_DIR, `pokemon-${pokemonId}.json`);
  if (fs.existsSync(diskPath)) {
    const data = JSON.parse(fs.readFileSync(diskPath, 'utf8'));
    memCache.set(pokemonId, data);
    return data;
  }
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
  if (!res.ok) {
    throw new Error(`PokéAPI HTTP ${res.status} for pokemon #${pokemonId}`);
  }
  const raw = await res.json();
  // Store compact representation (only name + moves per version_group)
  const compact = {
    id: raw.id,
    name: raw.name,
    moves: raw.moves.map((m) => ({
      slug: m.move.name,
      vg: m.version_group_details.map((d) => ({
        group: d.version_group.name,
        method: d.move_learn_method.name,
      })),
    })),
  };
  fs.writeFileSync(diskPath, JSON.stringify(compact));
  memCache.set(pokemonId, compact);
  return compact;
}

const ancestorCache = new Map();
async function fetchAncestorIds(pokemonId) {
  if (ancestorCache.has(pokemonId)) return ancestorCache.get(pokemonId);
  const diskPath = path.join(CACHE_DIR, `ancestors-${pokemonId}.json`);
  if (fs.existsSync(diskPath)) {
    const data = JSON.parse(fs.readFileSync(diskPath, 'utf8'));
    ancestorCache.set(pokemonId, data);
    return data;
  }
  const spRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`);
  if (!spRes.ok) return [];
  const sp = await spRes.json();
  const chainRes = await fetch(sp.evolution_chain.url);
  if (!chainRes.ok) return [];
  const chainData = await chainRes.json();

  const extractId = (url) => {
    const m = url.match(/\/(\d+)\/?$/);
    return m ? Number(m[1]) : 0;
  };

  let foundAncestors = [];
  function walk(node, pathIds) {
    const id = extractId(node.species.url);
    if (id === pokemonId) {
      foundAncestors = [...pathIds];
      return;
    }
    for (const child of node.evolves_to ?? []) {
      walk(child, [...pathIds, id]);
    }
  }
  walk(chainData.chain, []);
  fs.writeFileSync(diskPath, JSON.stringify(foundAncestors));
  ancestorCache.set(pokemonId, foundAncestors);
  return foundAncestors;
}

function getLearnableMethods(pokemonData, moveSlug, versionGroup) {
  const entry = pokemonData.moves.find((m) => m.slug === moveSlug);
  if (!entry) return [];
  return entry.vg.filter((d) => d.group === versionGroup).map((d) => d.method);
}

async function isMoveLegalWithPreEvos(pokemonId, moveSlug, versionGroup) {
  const mon = await fetchPokemon(pokemonId);
  const direct = getLearnableMethods(mon, moveSlug, versionGroup);
  if (direct.some((m) => LEGAL_CAMPAIGN_METHODS.has(m))) return { legal: true, mon };

  const ancestors = await fetchAncestorIds(pokemonId);
  for (const ancId of ancestors) {
    const ancMon = await fetchPokemon(ancId);
    const ancMethods = getLearnableMethods(ancMon, moveSlug, versionGroup);
    if (ancMethods.some((m) => LEGAL_CAMPAIGN_METHODS.has(m))) {
      return { legal: true, mon };
    }
  }
  return { legal: false, mon, methods: direct };
}

const LEGAL_CAMPAIGN_METHODS = new Set(['level-up', 'machine', 'tutor']);

async function main() {
  const filterVersions = new Set(process.argv.slice(2));
  const [{ ALL_PRESETS }, { GAME_VERSIONS, getVersionById }, { getVersionHmProfile }] =
    await Promise.all([
      bundleAndImport(path.join(ROOT, 'src/data/presets/index.ts')),
      bundleAndImport(path.join(ROOT, 'src/data/versions.ts')),
      bundleAndImport(path.join(ROOT, 'src/data/progression/hms.ts')),
    ]);

  const presetsToCheck =
    filterVersions.size > 0
      ? ALL_PRESETS.filter((p) => p.versionIds.some((v) => filterVersions.has(v)))
      : ALL_PRESETS;

  const versionsToCheck =
    filterVersions.size > 0
      ? GAME_VERSIONS.filter((v) => filterVersions.has(v.id))
      : GAME_VERSIONS;

  // Collect all unique Pokémon IDs to prefetch concurrently
  const uniqueIds = new Set();
  for (const preset of presetsToCheck) {
    for (const m of preset.members) uniqueIds.add(m.pokemonId);
  }
  for (const v of versionsToCheck) {
    const profile = getVersionHmProfile(v.id);
    for (const h of profile.helpers) uniqueIds.add(h.pokemonId);
  }

  console.log(`Fetching/loading PokéAPI data for ${uniqueIds.size} unique Pokémon...`);
  const idList = Array.from(uniqueIds);
  for (let i = 0; i < idList.length; i += 10) {
    await Promise.all(idList.slice(i, i + 10).map((id) => fetchPokemon(id)));
  }

  const errors = [];
  let checkedPresetMoves = 0;
  let checkedHelperMoves = 0;

  // 1. Verify all preset movesets
  for (const preset of presetsToCheck) {
    for (const versionId of preset.versionIds) {
      if (filterVersions.size > 0 && !filterVersions.has(versionId)) continue;
      const version = getVersionById(versionId);
      for (const member of preset.members) {
        for (const moveSlug of member.moves ?? []) {
          checkedPresetMoves++;
          const res = await isMoveLegalWithPreEvos(member.pokemonId, moveSlug, version.versionGroup);
          if (!res.legal) {
            const detail =
              res.methods.length > 0
                ? `only via [${res.methods.join(', ')}]`
                : 'NOT learned by Pokémon or any pre-evolution in this version_group';
            errors.push(
              `[PRESET] ${preset.id} (${versionId} / ${version.versionGroup}): #${member.pokemonId} ${res.mon.name} -> "${moveSlug}" is ILLEGAL (${detail})`,
            );
          }
        }
      }
    }
  }

  // 2. Verify all HM Helpers
  for (const version of versionsToCheck) {
    const profile = getVersionHmProfile(version.id);
    for (const helper of profile.helpers) {
      const mon = await fetchPokemon(helper.pokemonId);
      for (const hmName of helper.hmMoves) {
        checkedHelperMoves++;
        const moveSlug = hmName.toLowerCase().replace(/\s+/g, '-');
        const methods = getLearnableMethods(mon, moveSlug, version.versionGroup);
        const hasLegal = methods.some((m) => LEGAL_CAMPAIGN_METHODS.has(m));
        if (!hasLegal) {
          errors.push(
            `[HM HELPER] ${version.id} (${version.versionGroup}): #${helper.pokemonId} ${mon.name} -> "${moveSlug}" is ILLEGAL`,
          );
        }
      }
    }
  }

  console.log(
    `Checked ${checkedPresetMoves} preset moves across ${presetsToCheck.length} presets and ${checkedHelperMoves} HM Helper moves.`,
  );

  if (errors.length > 0) {
    console.error(`\nFOUND ${errors.length} LEGALITY ERROR(S):`);
    for (const err of errors) console.error(`  ✗ ${err}`);
    process.exit(1);
  }

  console.log('✓ 100% PokéAPI legality verified — zero illegal or egg-only moves!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
