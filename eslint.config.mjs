import web from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
const config = [...web, ...ts];
export default config;
