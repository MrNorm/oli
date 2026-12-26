import type { PageContext } from "vike/types";
import type { Data } from "./+data";

// Environment: server, client
export default (pageContext: PageContext<Data>) => {
  if (!pageContext.data.megabyte) {
    return "Megabyte not found - Oliver Northam";
  }
  return `${pageContext.data.megabyte.title} - Oliver Northam`;
};
