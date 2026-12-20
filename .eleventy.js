module.exports = function (eleventyConfig) {

    // Copiar recursos estáticos sin procesarlos
    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/js");
    eleventyConfig.addPassthroughCopy("src/img");

    // Colección de artículos del blog
    eleventyConfig.addCollection("posts", function (collectionApi) {
        return collectionApi
            .getFilteredByTag("posts")
            .sort((a, b) => b.date - a.date);
    });

    // Formato de fechas en español
    eleventyConfig.addFilter("readableDate", function (date) {
        return new Intl.DateTimeFormat("es-MX", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }).format(date);
    });
    
    // Obtener el slug correspondiente a una temática
    eleventyConfig.addFilter("categorySlug", function (category, tematicas) {
        const tematica = tematicas.find(item => item.name === category);

        if (!tematica) {
            throw new Error(`No existe una temática registrada para: ${category}`);
        }

        return tematica.slug;
    });

    return {
        pathPrefix: "/komandos_web/",
        // Directorios del proyecto
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes"
        },

        // Formatos que procesará Eleventy
        templateFormats: ["njk", "md", "html"],

        // Motores de plantillas
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};
