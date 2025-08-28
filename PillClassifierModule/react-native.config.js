const path = require('path');

module.exports = {
    project: {
        ios: {
            automaticPodsInstallation: true,
        },
        android: {
            sourceDir: './android',
        },
    },
    dependencies: {
        // Configure the module itself
        '@pill-classifier/module': {
            root: __dirname,
            platforms: {
                ios: {},
                android: {},
            },
        },
    },
};
