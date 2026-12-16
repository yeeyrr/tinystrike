// Shared map metadata. World builders and UI selectors should both consume
// this catalog so route IDs, display names, and theme colors never drift.
export const DEFAULT_MAP_ID = 'dustyard';

export const MAP_CATALOG = Object.freeze([
  Object.freeze({
    id: 'dustyard',
    name: 'Dustyard',
    location: '摩洛哥货运区',
    description: '烈日炙烤的巷道、狭窄的集市与漫长的庭院对决。',
    tempo: '均衡',
    colors: ['#d6a563', '#7a4828', '#241812'],
  }),
  Object.freeze({
    id: 'frostline',
    name: 'Frostline',
    location: '北极监听站',
    description: '冰封的补给隧道串联起零星的雪封要道。',
    tempo: '远程对枪',
    colors: ['#b9e8f2', '#397087', '#101e2b'],
  }),
  Object.freeze({
    id: 'neon_foundry',
    name: 'Neon Foundry',
    location: '夜间钢厂',
    description: '熔融的机械、鲜艳的招牌与危险的近身角度。',
    tempo: '快节奏',
    colors: ['#fa6f45', '#6338a2', '#111023'],
  }),
  Object.freeze({
    id: 'harbor',
    name: 'Harbor',
    location: '风暴海岸集装箱港',
    description: '雨湿的码头、堆叠的货柜与暴露的转点路线。',
    tempo: '战术',
    colors: ['#62a8b7', '#34525a', '#101b20'],
  }),
  Object.freeze({
    id: 'citadel',
    name: 'Citadel',
    location: '山地堡垒',
    description: '古老城墙与现代掩体在层叠高差中交汇。',
    tempo: '立体',
    colors: ['#d0bb82', '#665f47', '#191b17'],
  }),
]);

const MAP_IDS = new Set(MAP_CATALOG.map((map) => map.id));

export function normalizeMapId(value) {
  return MAP_IDS.has(value) ? value : DEFAULT_MAP_ID;
}

export function mapById(value) {
  const id = normalizeMapId(value);
  return MAP_CATALOG.find((map) => map.id === id) || MAP_CATALOG[0];
}
