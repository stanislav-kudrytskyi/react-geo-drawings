import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
    addons: ['@storybook/addon-docs', '@storybook/addon-links'],
    framework: {
        name: '@storybook/react-vite',
        options: {
            builder: {
                // The root vite.config.ts is a library build; Storybook gets its own app config.
                viteConfigPath: '.storybook/vite.config.ts',
            },
        },
    },
};

export default config;
