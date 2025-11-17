import { router } from "../trpc";
import { companyRouter } from "./company";
import { userRouter } from "./user";
import { searchRouter } from "./search";
import { b2gRouter } from "./b2g";

export const appRouter = router({
  company: companyRouter,
  user: userRouter,
  search: searchRouter,
  b2g: b2gRouter,
});

export type AppRouter = typeof appRouter;
