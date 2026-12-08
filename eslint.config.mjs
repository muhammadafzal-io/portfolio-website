import nextVitals from "eslint-config-next/core-web-vitals"

const eslintConfig = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  ...nextVitals,
  {
    // Mount-triggered fade-ins set state in an effect on purpose
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  {
    // Generated shadcn/ui code
    files: ["components/ui/**"],
    rules: { "react-hooks/purity": "warn" },
  },
]

export default eslintConfig
