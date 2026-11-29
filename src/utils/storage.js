export const localData = {
	set(key, value) {
		localStorage.setItem(key, JSON.stringify(value));
	},
	remove(key) {
		localStorage.removeItem(key);
	},
	clear() {
		localStorage.clear();
	},
	get(key) {
		const stored = localStorage.getItem(key);
		return stored == null ? undefined : stored;
	},
};
