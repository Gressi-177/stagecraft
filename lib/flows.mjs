// Stagecraft v7.0 — SQLite Wrapper for Multi-Screen Product Flows.
import path from "node:path";
import { getLayoutById, getStyleById } from "./vault-db.mjs";
import { applyStyleOverrides, readProjectLock } from "./project-lock.mjs";
import {
  PRODUCT_FLOWS,
  composeProductFlowPure,
  listProductFlows,
  matchProductFlow,
} from "./flows-core.mjs";

export { PRODUCT_FLOWS, composeProductFlowPure, listProductFlows, matchProductFlow };

export function composeProductFlow(
  db,
  { projectPath, flowId, goal = "", marketingStyleId, appStyleId } = {},
) {
  const lock = projectPath ? readProjectLock(db, projectPath) : null;
  const flow = matchProductFlow(flowId, goal);

  const mktId = marketingStyleId || lock?.marketingStyleId || flow.defaultMarketingStyleId;
  const appId = appStyleId || lock?.appStyleId || flow.defaultAppStyleId;

  const baseMkt = getStyleById(db, mktId) || getStyleById(db, flow.defaultMarketingStyleId) || getStyleById(db, "editorial-monochrome-light");
  const baseApp = getStyleById(db, appId) || getStyleById(db, flow.defaultAppStyleId) || getStyleById(db, "attio");

  const overrides = lock?.overrides || {};
  const marketingStyle = applyStyleOverrides(baseMkt, overrides);
  const appStyle = applyStyleOverrides(baseApp, overrides);

  const layoutsById = {};
  for (const r of flow.routes) {
    for (const lid of r.layoutIds) {
      if (!layoutsById[lid]) {
        const found = getLayoutById(db, lid);
        if (found) layoutsById[lid] = found;
      }
    }
  }

  const projectName = lock?.projectName || (projectPath ? path.basename(path.resolve(projectPath)) : "SaaS Product");
  const composed = composeProductFlowPure({
    flowId: flow.id,
    goal,
    projectName,
    marketingStyle,
    appStyle,
    layoutsById,
  });

  return {
    projectLock: lock,
    ...composed,
  };
}
