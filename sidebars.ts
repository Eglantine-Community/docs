import {existsSync} from 'node:fs';
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const hasFirstRun = existsSync('content/user/FirstRun.mdx');

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'User Documentation',
      collapsible: true,
      items: [
        'user/README',
        {
          type: 'category',
          label: 'Getting Started',
          items: [
            'user/QuickStart',
            ...(hasFirstRun ? ['user/FirstRun'] : []),
            'user/Basics',
            'user/Architectures',
            'user/CommandLine',
            'user/GameFormats',
          ],
        },
        {
          type: 'category',
          label: 'Controls & Input',
          items: [
            'user/Controllers',
            'user/GyroControls',
          ],
        },
        {
          type: 'category',
          label: 'Graphics & Performance',
          items: [
            'user/Graphics',
            'user/Performance',
            'user/GpuTroubleshooting',
            'user/Native',
            'user/Orphaned',
          ],
        },
        {
          type: 'category',
          label: 'Audio',
          items: [
            'user/Audio',
          ],
        },
        {
          type: 'category',
          label: 'Modding',
          items: [
            'user/Mods',
            'user/CFW',
            'user/InstallingAtmosphereMods',
            'user/ImportingSaves',
            'user/InstallingUpdatesDLC',
          ],
        },
        {
          type: 'category',
          label: 'Multiplayer',
          items: [
            'user/Multiplayer',
            'user/MultiplayerTroubleshooting',
            'user/ServerHosting',
          ],
        },
        {
          type: 'category',
          label: 'Data Management',
          items: [
            'user/Storage',
            'user/HowToAccessLogs',
            'user/SyncthingGuide',
          ],
        },
        {
          type: 'category',
          label: 'Advanced',
          items: [
            'user/Settings',
            'user/UpdateManagement',
            'user/KnownGameIssues',
            'user/GettingHelp',
            'user/MacOS',
            'user/LinuxPackaging',
            'user/SteamROM',
            'user/Troubleshoot',
            'user/AlterDateTime',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Build Guide',
      collapsible: true,
      items: [
        {
          type: 'category',
          label: 'Main Build',
          items: [
            'Build',
            'Options',
            'Deps',
            'CrossCompile',
            'Caveats',
            'DriverBugs',
          ],
        },
        {
          type: 'category',
          label: 'Platform-Specific',
          items: [
            'build/Android',
            'build/OlderCommits',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Developer',
      collapsible: true,
      items: [
        {
          type: 'category',
          label: 'Core Development',
          items: [
            'Development',
            'DesignOverview',
            'HosKernel',
            'CPMUtil',
            'Debug',
          ],
        },
        {
          type: 'category',
          label: 'NX2',
          items: [
            'nx2/debug-mcp',
            'nx2/benchmarks',
            'nx2/save-bank',
          ],
        },
        'dynarmic/README',
        'developer/game-presets',
      ],
    },
    {
      type: 'category',
      label: 'Policies',
      collapsible: true,
      items: [
        'policies/AI',
        'policies/Coding',
      ],
    },
    {
      type: 'category',
      label: 'Performance',
      collapsible: true,
      items: [
        'performance/MKW-INTEGRATION',
      ],
    },
    {
      type: 'category',
      label: 'Dynarmic',
      collapsible: true,
      items: [
        'dynarmic/Design',
      ],
    },
    {
      type: 'category',
      label: 'GPU',
      collapsible: true,
      items: [
        'NvidiaGpu',
      ],
    },
  ],
};

export default sidebars;
