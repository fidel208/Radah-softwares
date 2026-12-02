import "dotenv/config";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import bcrypt from "bcryptjs";
import prisma from "../lib/prisma.js";

const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email, password, done) => {
      try {
        const client = await prisma.client.findUnique({ where: { email } });
        if (!client || !client.password) {
          return done(null, false, { message: "Invalid credentials." });
        }

        const isMatch = await bcrypt.compare(password, client.password);
        if (!isMatch) {
          return done(null, false, { message: "Invalid credentials." });
        }

        return done(null, client);
      } catch (error) {
        return done(error, false);
      }
    },
  ),
);

passport.use(
  new JwtStrategy(jwtOptions, async (jwtPayload, done) => {
    try {
      if (!jwtPayload?.clientId) {
        return done(null, false);
      }

      const client = await prisma.client.findUnique({
        where: { clientId: jwtPayload.clientId },
      });

      if (!client) {
        return done(null, false);
      }

      return done(null, client);
    } catch (error) {
      return done(error, false);
    }
  }),
);

if (
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET &&
  process.env.GOOGLE_CALLBACK_URL
) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase();
          if (!email) {
            return done(null, false, {
              message: "No email returned from Google.",
            });
          }

          let client = await prisma.client.findUnique({
            where: { googleId: profile.id },
          });

          if (!client) {
            client = await prisma.client.findUnique({ where: { email } });
            if (client) {
              client = await prisma.client.update({
                where: { clientId: client.clientId },
                data: { googleId: profile.id },
              });
            } else {
              client = await prisma.client.create({
                data: {
                  name: profile.displayName || email.split("@")[0],
                  email,
                  googleId: profile.id,
                },
              });
            }
          }

          return done(null, client);
        } catch (error) {
          return done(error, false);
        }
      },
    ),
  );
}

export default passport;
