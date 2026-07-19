import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { syncUserToStream } from "./stream-utils";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: { enabled: true },
  databaseHooks: {
  user: {
    create: {
      after: async (user) => {
        await syncUserToStream({
          id: user.id,
          name: user.name,
          image: user.image,
        });
      },
    },
  },
},
});
