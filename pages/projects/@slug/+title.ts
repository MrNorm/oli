import type { PageContext } from "vike/types";
import type { Data } from "./+data";

// Environment: server, client
export default (pageContext: PageContext<Data>) => {
  if (!pageContext.data.project) {
    return "Project not found - Oliver Northam";
  }
  return `${pageContext.data.project.projectName} - Oliver Northam`;
};
