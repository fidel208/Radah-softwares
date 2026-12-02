import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { completeGoogleAuth } = useAuth();
  const oauthError = searchParams.get("error");
  const token = searchParams.get("token");
  const [asyncError, setAsyncError] = useState("");

  useEffect(() => {
    if (oauthError || !token) {
      return;
    }

    let cancelled = false;
    completeGoogleAuth(token)
      .then(() => {
        if (!cancelled) {
          navigate("/", { replace: true });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setAsyncError(
            err.response?.data?.message ||
              err.message ||
              "Google sign-in failed.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [oauthError, token, completeGoogleAuth, navigate]);

  const error =
    oauthError ||
    (!token ? "Authentication token was not provided." : asyncError);

  return (
    <main
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
        gap: "1rem",
      }}
    >
      {error ? (
        <>
          <h2>Sign-in Failed</h2>
          <p style={{ color: "#e32f33" }}>{error}</p>
          <button
            type="button"
            onClick={() => navigate("/", { replace: true })}
            style={{
              padding: "0.65rem 1.25rem",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#03203d",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
        </>
      ) : (
        <>
          <h2>Signing you in...</h2>
          <p>Please wait while we finish connecting your Google account.</p>
        </>
      )}
    </main>
  );
}

export default AuthCallback;
