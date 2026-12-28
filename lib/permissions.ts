import { createAccessControl } from "better-auth/plugins";
import {
  adminAc,
  defaultStatements,
  userAc,
} from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  news: ["create", "update", "delete", "publish"],
};

export const ac = createAccessControl(statement);

export const user = ac.newRole({
  ...userAc.statements,
  news: [],
});

export const admin = ac.newRole({
  ...adminAc.statements,
  news: ["create", "update", "delete", "publish"],
});

export const writer = ac.newRole({
  ...userAc.statements,
  news: ["create", "update"],
});

export const editor = ac.newRole({
  ...writer.statements,
  news: [...writer.statements.news, "publish", "delete"],
});

export const roles = { user, editor, writer, admin };

type Statement = typeof statement;
export type Permissions = {
  [K in keyof Statement]?: Statement[K][number][];
};
