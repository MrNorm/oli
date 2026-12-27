import type { Config } from "vike/types";
import vikePhoton from 'vike-photon/config'
import vikeReact from 'vike-react/config'

// Default config (can be overridden by pages)
// https://vike.dev/config

export default {
  // https://vike.dev/head-tags
  title: "Oliver Northam",
  description: "Oliver Northam builds teams, technology and slightly over-ambitious side projects.",

  photon: { server: "server/index.ts" },

  extends: [vikePhoton, vikeReact],
} satisfies Config;
