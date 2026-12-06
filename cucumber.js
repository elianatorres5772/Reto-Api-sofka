module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/support/**/*.ts', 'features/step-definitions/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: ['@serenity-js/cucumber'],
    formatOptions: { specDirectory: 'features' },
  },
};
