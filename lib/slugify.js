(function () {
    /**
     * Converts each line to a URL-friendly slug, e.g. "Çok Güzel Şey!" -> "cok-guzel-sey".
     * Requires latinize.js.
     * @param {string} text
     * @returns {string}
     */
    function slugify(text) {
        return String(text)
            .split(/\r?\n/)
            .map((line) => {
                return latinize(line.toLowerCase())
                    .normalize("NFD")
                    .replace(/[̀-ͯ]/g, "")
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-+|-+$/g, "");
            })
            .join("\n");
    }

    window.slugify = slugify;
})(window);
