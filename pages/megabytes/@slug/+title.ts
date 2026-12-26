import type { PageContext } from "vike/types";
import type { Data } from "./+data";

// Environment: server, client
export default (pageContext: PageContext<Data>) => {
  return `${pageContext.data.megabyte.title} - Oliver Northam`;
};
