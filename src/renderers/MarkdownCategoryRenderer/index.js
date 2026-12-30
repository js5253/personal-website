export default function createIntegration() {
  return {
    name: "@example/my-renderer",
    hooks: {
      "astro:config:setup": ({ addRenderer }) => {
        addRenderer({
          name: "@jsdev/md-section-renderer",
          serverEntrypoint: "@js/md-section-renderer/server.js",
        });
      },
    },
  };
}