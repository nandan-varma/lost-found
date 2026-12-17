import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";
  const siteUrl = isProduction
    ? "https://lost.nandan.fyi"
    : "http://localhost:3000";

  return {
    worker: defineWorker({
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      compatibilityDate: "2026-12-17",
      domains: isProduction ? ["lost.nandan.fyi"] : [],
      entrypoint: "vinext/server/fetch-handler",
      env: {
        APP_URL: bindings.text(siteUrl),
        ASSETS: bindings.assets(),
        BETTER_AUTH_SECRET: bindings.secret(),
        BETTER_AUTH_URL: bindings.text(siteUrl),
        EMAIL_SENDER_ADDRESS: bindings.text("lost-and-found@nandanvarma.com"),
        EMAIL_SENDER_NAME: bindings.text("Lost and Found"),
        FEATURE_FLAG_CREATE_ORGANIZATION: bindings.text("false"),
        HYPERDRIVE: bindings.hyperdrive({
          id: "794b839994dc4677a62f79cf90688217",
        }),
        IMAGES: bindings.r2({ name: "lost-and-found" }),
        IMAGES_PUBLIC_URL: bindings.text(
          "https://lost-and-found-images.nandanvarma.com"
        ),
        MICROSOFT_CLIENT_ID: bindings.secret(),
        MICROSOFT_CLIENT_SECRET: bindings.secret(),
        MICROSOFT_TENANT_ID: bindings.secret(),
        RESEND_API_KEY: bindings.secret(),
      },
      name: "lost-found",
      observability: { enabled: true },
    }),
  };
});
