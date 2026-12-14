import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { APIError } from "better-auth/api";
import { ObjectId } from "mongodb";
import { client, db } from "@/lib/db";

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // Google users always start as customers. Vendors sign up with email.
      mapProfileToUser: () => ({ role: "customer" }),
    },
  },
  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: false,
        defaultValue: "customer",
        input: true,
      },
      businessName: {
        type: "string",
        required: false,
        input: true,
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      subscriptionPlan: {
        type: "string",
        required: false,
        defaultValue: "free",
        input: false,
      },
      subscriptionExpiresAt: {
        type: "date",
        required: false,
        input: false,
      },
      wishlist: {
        type: "string[]",
        required: false,
        defaultValue: [],
        input: false,
      },
      stripeCustomerId: {
        type: "string",
        required: false,
        input: false,
      },
      stripeSubscriptionId: {
        type: "string",
        required: false,
        input: false,
      },
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          // Blocked accounts cannot create a new session.
          const user = await db
            .collection("user")
            .findOne({ _id: new ObjectId(session.userId) });
          if (user?.isBlocked) {
            throw new APIError("FORBIDDEN", {
              message:
                "Your account has been blocked. Please contact PizzaHub support.",
            });
          }
        },
      },
    },
    user: {
      create: {
        before: async (user) => {
          // Admin accounts can never be created through public sign up.
          const safeRole = ["vendor", "customer"].includes(user.role)
            ? user.role
            : "customer";
          return { data: { ...user, role: safeRole } };
        },
      },
      update: {
        before: async (user) => {
          // Users may edit their profile, but never their role or plan.
          const data = { ...user };
          delete data.role;
          delete data.subscriptionPlan;
          delete data.subscriptionExpiresAt;
          delete data.isBlocked;
          delete data.wishlist;
          return { data };
        },
      },
    },
  },
  // Vercel exposes the same app on a new *.vercel.app host for every
  // deployment, so the alias alone is not enough. These patterns cover the
  // canonical alias, the teal alias and any deployment/preview URL.
  trustedOrigins: [
    process.env.BETTER_AUTH_URL,
    process.env.NEXT_PUBLIC_APP_URL,
    "http://localhost:3000",
    "https://pizzahub-teal.vercel.app",
    "https://pizzahub*-sadman17.vercel.app",
  ].filter(Boolean),
  plugins: [jwt({ jwt: { expirationTime: "1h" } })],
});
