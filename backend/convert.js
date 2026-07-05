import fs from 'fs';
import path from 'path';

const files = [
  'server.js',
  'config/db.js',
  'middleware/auth.js',
  'models/User.js',
  'models/Food.js',
  'models/MealLog.js',
  'models/MealPlan.js',
  'routes/auth.js',
  'routes/foods.js',
  'routes/meals.js',
  'routes/mealplans.js',
  'routes/dashboard.js',
  'seed/seedFoods.js',
];

for (const file of files) {
  const filePath = path.join(process.cwd(), file);
  let content = fs.readFileSync(filePath, 'utf8');

  // dotenv special case
  content = content.replace(/require\('dotenv'\)\.config\((.*)\);/g, "import dotenv from 'dotenv';\ndotenv.config($1);");
  content = content.replace(/require\('dotenv'\)\.config\(\);/g, "import dotenv from 'dotenv';\ndotenv.config();");

  // Destructured imports (e.g. const { protect } = require('../middleware/auth'))
  content = content.replace(/const\s+\{([^}]+)\}\s*=\s*require\((['"])(.*?)\2\);/g, "import { $1 } from '$3.js';");
  
  // Default imports (e.g. const express = require('express'))
  content = content.replace(/const\s+([a-zA-Z0-9_]+)\s*=\s*require\((['"])(.*?)\2\);/g, (match, name, quote, modPath) => {
    // If it's a relative path, append .js
    if (modPath.startsWith('.')) {
      return `import ${name} from '${modPath}.js';`;
    }
    return `import ${name} from '${modPath}';`;
  });

  // module.exports = { protect } -> export { protect }
  content = content.replace(/module\.exports\s*=\s*\{([^}]+)\};/g, "export { $1 };");
  
  // module.exports = expression -> export default expression
  content = content.replace(/module\.exports\s*=\s*(.*?);/g, "export default $1;");

  fs.writeFileSync(filePath, content, 'utf8');
}
console.log('Conversion complete.');
