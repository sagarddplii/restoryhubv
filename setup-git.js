const { execSync } = require('child_process');

console.log('🔧 Git Configuration Setup');
console.log('==========================\n');

// Check if git is installed
try {
  const gitVersion = execSync('git --version', { encoding: 'utf8' });
  console.log('✅ Git is installed:', gitVersion.trim());
} catch (error) {
  console.log('❌ Git is not installed. Please install Git first:');
  console.log('   Download from: https://git-scm.com/download/win');
  console.log('   Or run: winget install --id Git.Git -e --source winget');
  process.exit(1);
}

console.log('\n📋 Next steps after Git installation:');
console.log('1. Configure your Git identity:');
console.log('   git config --global user.name "Your Name"');
console.log('   git config --global user.email "your.email@example.com"');
console.log('\n2. Initialize Git in your project:');
console.log('   git init');
console.log('\n3. Add all files:');
console.log('   git add .');
console.log('\n4. Make initial commit:');
console.log('   git commit -m "Initial commit"');
console.log('\n5. Create GitHub repository and push:');
console.log('   git remote add origin https://github.com/yourusername/restory-hub.git');
console.log('   git branch -M main');
console.log('   git push -u origin main');


