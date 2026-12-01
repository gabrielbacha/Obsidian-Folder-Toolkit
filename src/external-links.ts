export const WEBSITE_URL = 'https://mindfulapps.xyz/folder-toolkit/?utm_source=obsidian_app&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_settings';
export const FEATURE_REQUEST_URL = 'https://github.com/gabrielbacha/Obsidian-Folder-Toolkit/issues/new?template=feature_request.yml';
export const BUG_REPORT_URL = 'https://github.com/gabrielbacha/Obsidian-Folder-Toolkit/issues/new?template=bug_report.yml';
export const MORE_PLUGINS_URL = 'https://mindfulapps.xyz/obsidian/?utm_source=obsidian_app&utm_medium=referral&utm_campaign=obsidian_assets';
export const GITHUB_REPO_URL = 'https://github.com/gabrielbacha/Obsidian-Folder-Toolkit';
export const STAR_ON_GITHUB_LABEL = 'Star on GitHub';

export const ABOUT_AND_FEEDBACK = {
  heading: 'About',
  name: 'Folder Toolkit',
  description: 'By Mindful Apps',
  websiteLabel: 'Website',
  morePluginsLabel: 'More plugins',
  featureRequestLabel: 'Request a feature',
  bugReportLabel: 'Report a bug',
} as const;

export interface CompanionToolLink {
  readonly name: string;
  readonly description: string;
  readonly label: string;
  readonly url: string;
}

export const COMPANION_TOOLS: readonly CompanionToolLink[] = [
  {
    name: 'Bases Visuals',
    description: 'Add Notion-style pill colors and conditional formatting to Base tables.',
    label: 'Open in Obsidian',
    url: 'obsidian://show-plugin?id=bases-pill-colors',
  },
  {
    name: 'Better Search',
    description: 'Fast typo-tolerant fuzzy search for notes, file names, and content with live preview.',
    label: 'Open in Obsidian',
    url: 'obsidian://show-plugin?id=better-search',
  },
  {
    name: 'Lucy theme',
    description: 'Clean, Notion-inspired writing theme for Obsidian, Typora, and Zed.',
    label: 'View theme',
    url: 'https://mindfulapps.xyz/lucy/?utm_source=obsidian_app&utm_medium=referral&utm_campaign=obsidian_assets&utm_content=folder_toolkit_settings_lucy',
  },
];
