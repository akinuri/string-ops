(function () {
    /**
     * Converts each word in a string to title case.
     * Preserves whitespace and line breaks.
     * @param {string} text
     * @returns {string}
     */
    function titleCase(text) {
        return String(text).replace(/\S+/g, (word) => {
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        });
    }

    window.titleCase = titleCase;
})(window);
