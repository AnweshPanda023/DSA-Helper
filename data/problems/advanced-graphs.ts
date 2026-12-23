import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "advanced-graphs", { ...content })
 */
export const advancedGraphs: Problem[] = [
  p(332, "Reconstruct Itinerary", "H", "advanced-graphs"),
  p(1584, "Min Cost to Connect All Points", "M", "advanced-graphs"),
  p(743, "Network Delay Time", "M", "advanced-graphs"),
  p(778, "Swim in Rising Water", "H", "advanced-graphs"),
  p(269, "Alien Dictionary", "H", "advanced-graphs"),
  p(787, "Cheapest Flights Within K Stops", "M", "advanced-graphs"),
];
