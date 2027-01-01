import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { GetPostsCursorInputSchema } from "@/features/posts/schema/posts.schema";
import * as PostService from "@/features/posts/services/posts.service";
import { getServiceContext, setCacheHeaders } from "@/lib/hono/helper";
import { baseMiddleware } from "@/lib/hono/middlewares";

const app = new Hono<{ Bindings: Env }>();

app.use("*", baseMiddleware);

const route = app.get(
  "/",
  zValidator(
    "query",
    GetPostsCursorInputSchema.extend({
      cursor: z.coerce.number().int().positive().max(Number.MAX_SAFE_INTEGER).optional(),
      limit: z.coerce.number().int().min(1).max(50).optional(),
      excludePinned: z.enum(["true", "false"]).transform((value) => value === "true").optional(),
    }),
  ),
  async (c) => {
    const data = c.req.valid("query");
    const result = await PostService.getPostsCursor(getServiceContext(c), data);
    setCacheHeaders(c.res.headers, result.items.length === 0 ? "private" : "public");
    return c.json(result);
  },
);

export default route;
