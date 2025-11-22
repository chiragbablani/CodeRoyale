import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useMeQuery } from "../../generated/graphql";

export const HomePage = () => {
  const router = useRouter();
  const { data, loading } = useMeQuery();

  // Decide destination once auth query resolves
  useEffect(() => {
    if (!loading) {
      if (data?.me) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    }
  }, [loading, data, router]);

  // Render nothing while deciding
  return null;
};
