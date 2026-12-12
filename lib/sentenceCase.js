(function () {
    /**
     * Lowercases the text and capitalizes the first letter of each sentence and line.
     * Preserves whitespace and line breaks.
     * @param {string} text
     * @returns {string}
     */
    function sentenceCase(text) {
        return String(text)
            .toLowerCase()
            .replace(/(^\s*|[.!?]\s+)(\p{L})/gmu, (match, before, letter) => {
                return before + letter.toUpperCase();
            });
    }

    window.sentenceCase = sentenceCase;
})(window);
