module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:react-refresh/recommended',
    'plugin:react/recommended',
    'plugin:prettier/recommended', // Make sure this is always the last element in the array.
  ],
  plugins: ['@typescript-eslint', 'react', 'react-refresh', 'react-hooks', 'prettier'],
  rules: {
    'prettier/prettier': 'error',
    'react/react-in-jsx-scope': 'off', // Not needed with React 17+
    'react/jsx-uses-react': 'off', // Not needed with React 17+
    'no-unused-vars': 'off', // Disable the base rule
    '@typescript-eslint/no-unused-vars': 'warn', // Use the TypeScript-specific rule
    'react/prop-types': 'off', // Disable prop-types
    'react/display-name': 'off', // Disable display name
  },
};
