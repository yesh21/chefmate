export const ACHIEVEMENTS = [
  {
    id: 'first_cook',
    name: 'First Steps',
    description: 'Marked your first recipe as cooked',
    icon: '🌟',
    requirement: 1,
    type: 'total_cooked',
    xp: 10,
  },
  {
    id: 'italian_master',
    name: 'Italian Master',
    description: 'Cooked 5 Italian recipes',
    icon: '🇮🇹',
    requirement: 5,
    cuisine: 'Italian',
    xp: 50,
  },
  {
    id: 'mexican_master',
    name: 'Mexican Master',
    description: 'Cooked 5 Mexican recipes',
    icon: '🇲🇽',
    requirement: 5,
    cuisine: 'Mexican',
    xp: 50,
  },
  {
    id: 'asian_master',
    name: 'Asian Master',
    description: 'Cooked 5 Asian recipes',
    icon: '🥢',
    requirement: 5,
    cuisines: ['Chinese', 'Japanese', 'Thai', 'Vietnamese'],
    xp: 50,
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Cooked 10 quick meals (<20 min)',
    icon: '⚡',
    requirement: 10,
    timeRange: 'quick',
    xp: 30,
  },
  {
    id: 'weekend_chef',
    name: 'Weekend Chef',
    description: 'Completed 5 long recipes',
    icon: '👨‍🍳',
    requirement: 5,
    timeRange: 'long',
    xp: 75,
  },
  {
    id: 'vegetarian_friendly',
    name: 'Plant Power',
    description: 'Cooked 10 vegetarian dishes',
    icon: '🌱',
    requirement: 10,
    category: 'Vegetarian',
    xp: 40,
  },
  {
    id: 'seafood_lover',
    name: 'Seafood Lover',
    description: 'Cooked 7 seafood dishes',
    icon: '🦐',
    requirement: 7,
    category: 'Seafood',
    xp: 60,
  },
  {
    id: 'dessert_wizard',
    name: 'Dessert Wizard',
    description: 'Made 5 desserts',
    icon: '🍰',
    requirement: 5,
    category: 'Dessert',
    xp: 35,
  },
  {
    id: 'breakfast_champion',
    name: 'Breakfast Champion',
    description: 'Cooked 5 breakfast meals',
    icon: '🍳',
    requirement: 5,
    category: 'Breakfast',
    xp: 25,
  },
  {
    id: 'globe_trotter',
    name: 'Globe Trotter',
    description: 'Cooked recipes from 10 different countries',
    icon: '🌍',
    requirement: 10,
    type: 'unique_cuisines',
    xp: 100,
  },
  {
    id: 'recipe_explorer',
    name: 'Recipe Explorer',
    description: 'Viewed 50 different recipes',
    icon: '🔍',
    requirement: 50,
    type: 'views',
    xp: 20,
  },
  {
    id: 'collection_master',
    name: 'Collection Master',
    description: 'Created 5 recipe collections',
    icon: '📚',
    requirement: 5,
    type: 'collections',
    xp: 45,
  },
  {
    id: 'dedicated_chef',
    name: 'Dedicated Chef',
    description: 'Cooked 25 recipes',
    icon: '⭐',
    requirement: 25,
    type: 'total_cooked',
    xp: 150,
  },
  {
    id: 'master_chef',
    name: 'Master Chef',
    description: 'Cooked 50 recipes',
    icon: '🏆',
    requirement: 50,
    type: 'total_cooked',
    xp: 300,
  },
];

export const CHEF_LEVELS = [
  { level: 1, name: 'Kitchen Novice', xp: 0, icon: '👶', color: 'text-gray-500' },
  { level: 2, name: 'Home Cook', xp: 50, icon: '🍳', color: 'text-green-500' },
  { level: 3, name: 'Aspiring Chef', xp: 150, icon: '👨‍🍳', color: 'text-blue-500' },
  { level: 4, name: 'Skilled Cook', xp: 300, icon: '🔥', color: 'text-orange-500' },
  { level: 5, name: 'Culinary Expert', xp: 500, icon: '⭐', color: 'text-yellow-500' },
  { level: 6, name: 'Master Chef', xp: 800, icon: '🏆', color: 'text-purple-500' },
  { level: 7, name: 'Legendary Chef', xp: 1200, icon: '👑', color: 'text-pink-500' },
];

export function getChefLevel(xp) {
  let currentLevel = CHEF_LEVELS[0];
  for (let i = CHEF_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= CHEF_LEVELS[i].xp) {
      currentLevel = CHEF_LEVELS[i];
      break;
    }
  }

  const nextLevel = CHEF_LEVELS[currentLevel.level] || null;
  const progress = nextLevel
    ? ((xp - currentLevel.xp) / (nextLevel.xp - currentLevel.xp)) * 100
    : 100;

  return {
    ...currentLevel,
    nextLevel,
    progress: Math.min(progress, 100),
    xpToNext: nextLevel ? nextLevel.xp - xp : 0,
  };
}
