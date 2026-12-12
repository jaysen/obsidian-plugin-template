/** Everything this plugin saves in `data.json`. Pure: no runtime `obsidian` import. */
export interface TemplateSettings {
	/** Leave a note's front matter out of its word count. */
	skipFrontmatter: boolean;
}

/** The value of each setting until the user changes it. */
export const DEFAULT_SETTINGS: TemplateSettings = {
	skipFrontmatter: true,
};

/**
 * Settings from whatever `loadData()` returned: a default for anything missing
 * or of the wrong type, so the rest of the plugin can trust them.
 */
export function normalizeSettings(raw: unknown): TemplateSettings {
	const data = (typeof raw === 'object' && raw !== null ? raw : {}) as Partial<Record<keyof TemplateSettings, unknown>>;
	return {
		skipFrontmatter: typeof data.skipFrontmatter === 'boolean' ? data.skipFrontmatter : DEFAULT_SETTINGS.skipFrontmatter,
	};
}
