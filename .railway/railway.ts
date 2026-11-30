import { defineRailway, github, postgres, project, service, volume } from "railway/iac";

export default defineRailway(() => {
  const VoyageAI = github("Nithish-Bharathwaj-N/Voyage-AI");

  const Postgres = postgres("Postgres", { region: "iad" });
  Postgres.deploy = { multiRegionConfig: { iad: { numReplicas: 1 } } };
  Postgres.networking = { privateNetworkEndpoint: "postgres" };

  const postgresVolume = volume("postgres-volume", {
    alerts: { usage: { "100": {}, "80": {}, "95": {} } },
    allowOnlineResize: true,
    region: "iad",
    sizeMB: 500,
  });

  // NestJS API backend — built via Dockerfile.prod
  const api = service("api", {
    source: VoyageAI,
    build: {
      builder: "NIXPACKS",
      dockerfilePath: "apps/api/Dockerfile.prod",
    },
    start: "node apps/api/dist/main",
    replicas: { iad: 1 },
  });

  // Next.js frontend
  const web = service("web", {
    source: VoyageAI,
    build: {
      buildCommand: "pnpm --filter web build",
      buildEnvironment: "V3",
      builder: "NIXPACKS",
    },
    start: "pnpm --filter web start -- -p ${PORT:-3000}",
    replicas: { iad: 1 },
    domains: ["roamiq.up.railway.app"],
  });

  return project("roamiq", {
    variables: { managed: false },
    resources: [api, Postgres, web, postgresVolume],
  });
});
